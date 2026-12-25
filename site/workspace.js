"use strict";
let decodeJob, result, fileRevision=0, binModel;
const binaries=new Map();
function fileLabel(id){
    const name=$(id).files[0]?.name || (id==="binaryFile"?binaryFilename:null);
    $(id+"Name").title=name||"";
    label(id+"Name",()=>name || tr("未選択","No file chosen"));
}
for(const id of ["recording","binaryFile"]){
    $(id).addEventListener("change",()=>fileLabel(id));
    fileLabel(id);
}
function keepBinary(){
    if (binModel && binaryBytes) binaries.set(binModel,{bytes:binaryBytes,padding:binaryPadding,filename:binaryFilename,name:$("name").value,address:$("address").value});
    binModel=null;
}
function setModels(vendor,model,kind,direction) {
    const isSharp=vendor.value==="sharp";
    const ids=isSharp?engines.sharp.capabilities.filter(c=>c.kind==="basic").map(c=>c.model):
        engines.casio.capabilities.models.map(m=>m.id);
    const selected=model.value;
    model.replaceChildren(...ids.map(id=>new Option(id.toUpperCase(),id)));
    model.value=ids.includes(selected)?selected:ids[0];
    const binSpec=isSharp && engines.sharp.capabilities.find(c=>c.model===model.value && c.kind==="bin");
    const available=binSpec && binSpec.directions.includes(direction);
    kind.options[1].disabled=!available;
    if(!available)kind.value="basic";
}
function configureWriter(){
    setModels($("vendor"),$("model"),$("kind"),"encode");
    document.body.classList.toggle("sharp",sharp());
    document.body.classList.toggle("bin",binary());
    $("sharpNote").hidden=!sharp();
    $("binary").hidden=!binary();
    $("name").maxLength=sharp()?7:8;
    renderContext();
}
function configureReader(){
    setModels($("decodeVendor"),$("decodeModel"),$("decodeKind"),"decode");
    $("decodeModel").parentElement.hidden=$("decodeKind").parentElement.hidden=$("autoDetect").checked;
    renderContext();
    markPrevious();
}
function switchMode(){
    $("writer").hidden=$("encodeSettings").hidden=reading();
    $("reader").hidden=$("decodeSettings").hidden=!reading();
    if(reading())audio.pause();
}
function renderContext(){
    const max=$("name").maxLength;
    const printable=sharp() && !binary() && engines.sharp.capabilities.some(c=>
        c.model===$("model").value && c.kind==="basic" && c.format!=="OLD");
    document.querySelector(".wide small").textContent=printable
        ? tr("半角英数字・記号で最大7文字","Up to 7 printable ASCII characters")
        : tr("半角英数字・最大"+max+"文字","Up to "+max+" letters or digits");
    document.querySelector(".spec").textContent=sharp()?"48 kHz · 8 bit · Mono · "+tr("矩形波","Square")+" 80%":"22.05 kHz · 8 bit · Mono · "+tr("正弦波","Sine");
    const auto=$("autoDetect").checked;
    const mix=$("decodeVendor").value==="sharp" && $("decodeKind").value==="basic";
    $("track").options[0].textContent=!auto && mix ? tr("左右平均","Mix channels") : tr("自動","Auto");
    $("readHint").textContent=auto
        ? tr("録音元のメーカーを選んでください。SHARP BASIC のステレオは左右平均、その他はチャンネルを自動選択します。",
             "Select the recording’s brand. Stereo channels are mixed for SHARP BASIC and selected automatically for other formats.")
        : mix
        ? tr("パスワードなしの BASIC に対応します。片側だけに信号がある場合は、左または右を選んでください。","Unprotected BASIC. If only one channel has a signal, choose Left or Right.")
        : tr("ステレオ録音で復元できない場合は、左右を指定してお試しください。","For stereo recordings, try the left or right channel if automatic detection fails.");
}
window.addEventListener("uilanguage",renderContext);
configureReader();
switchMode();
function markPrevious(){
    const input=result?.input;
    $("previousResult").hidden=!input || (input.file===$("recording").files[0] &&
        input.vendor===$("decodeVendor").value && String(input.channel)===$("track").value &&
        input.auto===$("autoDetect").checked &&
        (input.auto || (input.model===$("decodeModel").value && input.kind===$("decodeKind").value)));
}
$("recording").onchange=$("track").onchange=markPrevious;
function clearResult(){
    decodeJob?.terminate();
    decodeJob=null;
    $("cancel").hidden=$("cancel").disabled=true;
    $("decode").disabled=false;
    $("progress").hidden=true;
    label("report",()=>"");
    $("report").className="";
    $("copyReport").hidden=true;
    $("segments").hidden=true;
    $("segments").open=false;
    label("segmentText",()=>"");
    $("candidates").hidden=true;
    $("candidateModel").replaceChildren();
    label("detected",()=>"");
    label("candidateHint",()=>"");
    $("toResult").hidden=$("recovered").hidden=true;
    label("resultSource",()=>"");
    label("saveResult",()=>"");
    result=null;
    markPrevious();
}
let basicName;
function switchWriter(){
    keepBinary();
    fileRevision++;
    configureWriter();
    const model=$("model").value;
    if (binary()) {
        basicName ??= $("name").value;
        binModel=model;
        const previous=binaries.get(model);
        binaryBytes=previous?.bytes;
        binaryPadding=previous?.padding??0;
        binaryFilename=previous?.filename;
        $("binaryFile").value="";
        fileLabel("binaryFile");
        $("name").value=previous?.name??"ROM";
        $("address").value=previous?.address??"8000";
        return update();
    }
    if (basicName!==undefined) {
        $("name").value=basicName;
        basicName=undefined;
    }
    update();
}
for (const id of ["vendor","model","kind"]) $(id).onchange=switchWriter;
for (const id of ["makeWav","readWav"]) $(id).onchange=switchMode;
for (const id of ["decodeVendor","decodeModel","decodeKind","autoDetect"]) $(id).onchange=configureReader;
$("binaryFile").onchange=async e=>{
    const file=e.target.files[0], token=++fileRevision;
    reset();
    binaryBytes=undefined;
    binaryPadding=0;
    binaryFilename=file?.name;
    binaries.delete(binModel);
    $("binaryPreview").hidden=$("copyBinary").hidden=true;
    label("binaryInfo",()=>"");
    if(!file)return update();
    showStatus(()=>tr("読み込み中…","Reading…"));
    try {
        const {readMachineCode}=await import("./machine-code.mjs");
        const image=await readMachineCode(file);
        if(token!==fileRevision)return;
        binaryBytes=image.bytes;
        binaryPadding=image.padding;
        if(image.address!==undefined)$("address").value=hex(image.address);
        $("name").value=file.name.split(".")[0].toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,$("name").maxLength)||"ROM";
        update();
    } catch(error){
        if(token===fileRevision)fail(()=>machineCodeMessage(error));
    }
};
$("address").oninput=update;
$("cancel").onclick=()=>decodeJob?.cancel();
$("decode").onclick=()=>startDecode();
function startDecode(previous=null,previewModel=null){
    const file=previous?.input.file??$("recording").files[0];
    if(!file){
        if(result)return alert(tr("WAV ファイルを選択してください","Choose a WAV file."));
        return label("report",()=>tr("WAV ファイルを選択してください","Choose a WAV file."));
    }
    const track=$("track").value;
    const auto=$("autoDetect").checked;
    const input=previous?.input??{
        file,vendor:$("decodeVendor").value,channel:track==="auto"?track:Number(track),
        auto,
        model:auto?$("decodeModel").options[0].value:$("decodeModel").value,
        kind:auto?"basic":$("decodeKind").value
    };
    clearResult();
    const {vendor,channel}=input;
    const model=previewModel??input.model,kind=previous?.kind??input.kind;
    const fields={op:"decode",model,kind,file,channel};
    label("report",()=>tr("解析中…","Decoding…"));
    $("progress").hidden=false;
    $("progress").removeAttribute("value");
    $("cancel").hidden=$("cancel").disabled=false;
    $("decode").disabled=true;
    function complete(data){
        if(data.event==="error" && !data.measured && needsLevels(data)){
            decodeJob=inspectLevels(file,data,complete,progress);
            return;
        }
        decodeJob=null;
        $("progress").hidden=true;
        $("cancel").hidden=$("cancel").disabled=true;
        $("decode").disabled=false;
        $("copyReport").hidden=false;
        if (data.event!=="result") {
            if(data.event!=="cancelled") $("report").className="bad";
            label("report",()=>data.event==="cancelled"?tr("中止しました","Cancelled"):failureReport(data));
            return;
        }
        data.input=input;
        data.model??=model;
        data.kind??=kind;
        if(previous)data.models=previous.models;
        if(data.models)showCandidates(data);
        showRecording(data);
    }
    function progress(p){
        if(p.probing){
            $("progress").removeAttribute("value");
            label("report",()=>tr("同期音とヘッダを確認中…","Checking sync tone and header…"));
            return;
        }
        if(p.totalFrames){
            $("progress").max=p.totalFrames;
            $("progress").value=p.processedFrames;
        } else $("progress").removeAttribute("value");
        label("report",()=>(p.measuring?tr("録音レベルの確認中 ","Checking recording levels "):tr("解析中 ","Decoding "))+(p.caption?p.caption+" ":"")
            +(p.totalFrames?Math.floor(100*p.processedFrames/p.totalFrames)+"%":"")
            +(p.channel!=null?" · ch "+(p.channel+1):"")+(p.pass!=null?tr(" · パス "," · pass ")+p.pass:""));
    }
    decodeJob=input.auto && !previous
        ? detectRecording({vendor,...fields},complete,progress)
        : requestJob(vendor,fields,complete,progress);
}
function showCandidates(data){
    $("candidates").hidden=false;
    $("candidateModel").replaceChildren(...data.models.map(id=>new Option(id.toUpperCase(),id,false,id===data.model)));
    label("detected",()=>tr("判別結果 · ","Detected · ")+data.vendor.toUpperCase()+" "+data.format+" "+data.kind.toUpperCase());
    const differs=data.interpretations?.some(t=>t.text!==data.text);
    label("candidateHint",()=> (data.interpretations
        ? tr("再コンパイルで一致した機種","Models matching the round trip")
        : tr("形式に対応する機種","Models supporting this format"))
        +" · "+data.models.map(id=>id.toUpperCase()).join(", ")+
        tr("。録音元の機種は確定できません。",". The original model cannot be confirmed.")+
        (differs?tr("機種によって復元本文が異なります。"," The recovered text varies by model."):""));
}
$("candidateModel").onchange=()=>{
    const model=$("candidateModel").value;
    if(result.vendor==="casio")return startDecode(result,model);
    const tape=result.interpretations?.find(t=>t.model===model);
    result.model=model;
    if(tape){
        result.text=tape.text;
        result.meta.name=tape.name;
        result.meta.size=tape.size;
    }
    showRecording(result);
};
function showRecording(data){
    result=data;
    markPrevious();
    label("resultSource",()=>[data.input.file.name,data.vendor.toUpperCase(),data.model.toUpperCase(),data.kind.toUpperCase(),
        data.input.channel==="auto"?tr("チャンネル自動","Auto channel"):tr("チャンネル ","Channel ")+(data.input.channel+1)].join(" · "));
    const m=data.meta,p=m.pcm,isBin=data.kind==="bin";
    $("report").className="ok";
    label("report",()=>[data.vendor.toUpperCase(),data.format,isBin?"BIN":"BASIC",m.name||tr("無名","Untitled"),p.sampleRate+" Hz",p.bits+" bit",p.channels+" ch",
        (p.totalFrames/p.sampleRate).toFixed(2)+tr(" 秒"," s"),isBin?hex(m.startAddress)+" – "+hex(m.endAddress):"",
        (m.size??m.byteCount)+tr(" バイト"," bytes"),m.segments?m.segments.length+tr(" 区間"," segments"):"",data.vendor==="sharp"?tr("検査値 OK","Checksum OK"):""].filter(Boolean).join(" · ")
        +(data.diagnostics?.length?"\n"+diagnostic(data):""));
    if(m.segments?.length){
        $("segments").hidden=false;
        label("segmentText",()=>m.segments.map((segment,i)=>{
            const seconds = frame=>(frame/p.sampleRate).toFixed(3);
            return (i+1)+". "+seconds(segment.firstFrame)+"–"+seconds(segment.endFrame)+tr(" 秒"," s")
                +" · "+segment.byteCount+tr(" バイト · "," bytes · ")+tr("フレーム ","frames ")+segment.firstFrame+"–"+segment.endFrame;
        }).join("\n"));
    }
    label("saveResult",()=>isBin?tr("ファイルに保存","Save file"):tr("BAS 保存","Save BAS"));
    $("toResult").hidden=$("recovered").hidden=false;
    const preview=$("preview");
    if(isBin)showDump(preview,data.bytes,m.startAddress);
    else {
        preview.textContent=data.text;
        preview.scrollTop=preview.scrollLeft=0;
    }
}

// A complete 16-bit address space fits in 4096 rows. Keep one text node
// so selection and copy include rows outside the scroll area.
const byteHex=Array.from({length:256},(_,i)=>i.toString(16).toUpperCase().padStart(2,"0"));
function formatDump(bytes,address){
    const data=new Uint8Array(bytes);
    const lines=[];
    for(let i=0;i<data.length;i+=16){
        let row=hex(address+i)+" ";
        const end=Math.min(i+16,data.length);
        for(let j=i;j<end;j++)row+=" "+byteHex[data[j]];
        lines.push(row);
    }
    return lines.join("\n");
}
function showDump(element,bytes,address){
    const text=formatDump(bytes,address);
    if(element.textContent!==text){
        element.textContent=text;
        element.scrollTop=element.scrollLeft=0;
    }
}
let noticeTimer;
for (const [button,target] of [["copyReport","report"],["copyResult","preview"],["copyBinary","binaryPreview"],["copyError","error"]])
    $(button).onclick=async ()=>{
        let extra="";
        if(target==="report" && result?.meta.segments) extra="\n"+JSON.stringify(result.meta.segments);
        try {
            await navigator.clipboard.writeText($(target).textContent+extra);
            clearTimeout(noticeTimer);
            label("notice",()=>tr("コピーしました","Copied to clipboard"));
            noticeTimer=setTimeout(()=>label("notice",()=>""),2000);
        }
        catch { alert(tr("表示を選択してコピーしてください","Select the text and copy it manually.")); }
    };
