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
    if (binModel && binaryBytes) binaries.set(binModel,{bytes:binaryBytes,filename:binaryFilename,name:$("name").value,address:$("address").value});
    binModel=null;
}
function configure(vendor,model) {
    $("vendor").value=vendor;
    const ids=sharp()?engines.sharp.capabilities.filter(c=>c.kind==="basic").map(c=>c.model):
        engines.casio.capabilities.models.map(m=>m.id);
    $("model").replaceChildren(...ids.map(id=>new Option(id.toUpperCase(),id)));
    $("model").value=ids.includes(model)?model:ids[0];
    const binSpec=sharp() && engines.sharp.capabilities.find(c=>c.model===$("model").value && c.kind==="bin");
    const available=binSpec && binSpec.directions.includes(reading()?"decode":"encode");
    $("kind").options[1].disabled=!available;
    if (!available) $("kind").value="basic";
    $("editResult").hidden=binary() && !binSpec.directions.includes("encode");
    document.body.classList.toggle("sharp",sharp());
    document.body.classList.toggle("bin",binary());
    $("sharpNote").hidden=!sharp();
    $("binary").hidden=!binary();
    $("writer").hidden=reading();
    $("reader").hidden=!reading();

    $("name").maxLength=binary() && binSpec.format!=="OLD"?6:sharp()?7:8;
    renderContext();
}
function renderContext(){
    const max=$("name").maxLength;
    const printable=sharp() && !binary() && engines.sharp.capabilities.some(c=>
        c.model===$("model").value && c.kind==="basic" && c.format!=="OLD");
    document.querySelector(".wide small").textContent=printable
        ? tr("半角英数字・記号で最大7文字","Up to 7 printable ASCII characters")
        : tr("半角英数字・最大"+max+"文字","Up to "+max+" letters or digits");
    document.querySelector(".spec").textContent=sharp()?"8 kHz · 8 bit · Mono":"22.05 kHz · 8 bit · Mono · "+tr("正弦波","Sine");
    const auto=$("autoDetect").checked;
    $("track").options[0].textContent=!auto && sharp() && !binary() ? tr("左右平均","Mix channels") : tr("自動","Auto");
    $("readHint").textContent=auto
        ? tr("現在の設定から順に試します。SHARP BASIC のステレオは左右平均、その他はチャンネルを自動選択します。",
             "Current settings are tried first. Stereo channels are mixed for SHARP BASIC and selected automatically for other formats.")
        : sharp() && !binary()
        ? tr("パスワードなしの BASIC に対応します。片側だけに信号がある場合は、左または右を選んでください。","Unprotected BASIC. If only one channel has a signal, choose Left or Right.")
        : tr("ステレオ録音で復元できない場合は、左右を指定してお試しください。","For stereo recordings, try the left or right channel if automatic detection fails.");
}
window.addEventListener("uilanguage",renderContext);
renderContext();
function defaultSource(){
    loadSource(sharp()?'10 PRINT "HELLO"\n20 END':sample,"SAMPLE.bas","SAMPLE");
}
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
    $("attempts").hidden=true;
    $("attempts").open=false;
    label("attemptText",()=>"");
    label("segmentText",()=>"");
    $("candidates").hidden=true;
    $("candidateModel").replaceChildren();
    label("detected",()=>"");
    label("candidateHint",()=>"");
    $("toResult").hidden=$("recovered").hidden=true;
    result=null;
}
async function switchContext(){
    keepBinary();
    reset();
    clearResult();
    fileRevision++;
    const token=revision;
    configure($("vendor").value,$("model").value);
    const vendor=$("vendor").value, model=$("model").value;
    if (reading()) return;
    if (binary()) {
        binModel=model;
        const previous=binaries.get(model);
        binaryBytes=previous?.bytes;
        binaryFilename=previous?.filename;
        $("binaryFile").value="";
        fileLabel("binaryFile");
        $("name").value=previous?.name??"ROM";
        $("address").value=previous?.address??"8000";
        return update();
    }
    label("saved",()=>"");
    $("source").value="";
    try {
        let draft=sessionDrafts.get(draftKey(vendor,model)) || await storage(false,s=>s.get(draftKey(vendor,model)));
        if (!draft && vendor==="casio") {
            const legacy=await storage(false,s=>s.get("draft"));
            if (legacy?.model===model) draft=legacy;
        }
        if (revision!==token) return;
        if (draft) restore(draft);
        else defaultSource();
    } catch {
        if (revision===token) {defaultSource();storageError()}
    }
}
for (const id of ["vendor","model","makeWav","readWav","kind"]) $(id).onchange=switchContext;
$("binaryFile").onchange=async e=>{
    const file=e.target.files[0], token=++fileRevision;
    reset();
    binaryBytes=undefined;
    binaryFilename=file?.name;
    binaries.delete(binModel);
    $("binaryPreview").hidden=true;
    label("binaryInfo",()=>"");
    if (!file || !file.size || file.size>65536) return fail(()=>tr("1〜65,536 バイトの BIN を選択してください","Choose a BIN file of 1–65,536 bytes."));
    try {
        const bytes=await file.arrayBuffer();
        if (token!==fileRevision) return;
        binaryBytes=bytes;
        $("name").value=file.name.split(".")[0].toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,$("name").maxLength)||"ROM";
        update();
    } catch {if(token===fileRevision) fail(()=>tr("読み込めませんでした","Could not read the file."))}
};
$("address").oninput=update;
$("recording").onchange=$("track").onchange=clearResult;
$("cancel").onclick=()=>decodeJob?.cancel();
$("autoDetect").onchange=()=>{clearResult();renderContext()};
$("decode").onclick=()=>startDecode();
function startDecode(casioModels=null){
    clearResult();
    const file=$("recording").files[0];
    if(!file) return label("report",()=>tr("WAV ファイルを選択してください","Choose a WAV file."));
    const track=$("track").value;
    const vendor=$("vendor").value, model=$("model").value, kind=$("kind").value;
    const fields={op:"decode",model,kind,file,channel:track==="auto"?track:Number(track)};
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
            if(data.failures){
                $("attempts").hidden=false;
                label("attemptText",()=>data.failures.map(f=>f.route+"\n"+diagnostic(f)).join("\n\n"));
            }
            label("report",()=>data.event==="cancelled"?tr("中止しました","Cancelled"):failureReport(data));
            return;
        }
        if(casioModels) Object.assign(data,{models:casioModels,model,kind});
        if(data.models){
            $("kind").value=data.kind;
            configure(data.vendor,data.model);
            showCandidates(data);
        }
        showRecording(data);
    }
    function progress(p){
        if(p.totalFrames){
            $("progress").max=p.totalFrames;
            $("progress").value=p.processedFrames;
        } else $("progress").removeAttribute("value");
        label("report",()=>(p.measuring?tr("録音レベルの確認中 ","Checking recording levels "):tr("解析中 ","Decoding "))+(p.caption?p.caption+" ("+p.attempt+"/"+p.attempts+") ":"")
            +(p.totalFrames?Math.floor(100*p.processedFrames/p.totalFrames)+"%":"")
            +(p.channel!=null?" · ch "+(p.channel+1):"")+(p.pass!=null?tr(" · パス "," · pass ")+p.pass:""));
    }
    decodeJob=$("autoDetect").checked && !casioModels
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
    configure(result.vendor,model);
    if(result.vendor==="casio") return startDecode(result.models);
    const tape=result.interpretations?.find(t=>t.model===model);
    result.model=model;
    if(tape){
        result.text=tape.text;
        result.meta.name=tape.name;
        result.meta.size=tape.size;
        preview();
    }
};
function showRecording(data){
    result=data;
    const m=data.meta,p=m.pcm;
    $("report").className="ok";
    label("report",()=>[data.vendor.toUpperCase(),data.format,binary()?"BIN":"BASIC",m.name||tr("無名","Untitled"),p.sampleRate+" Hz",p.bits+" bit",p.channels+" ch",
        (p.totalFrames/p.sampleRate).toFixed(2)+tr(" 秒"," s"),binary()?hex(m.startAddress)+" – "+hex(m.endAddress):"",
        (m.size??m.byteCount)+tr(" バイト"," bytes"),m.segments?m.segments.length+tr(" 区間"," segments"):"",sharp()?tr("検査値 OK","Checksum OK"):""].filter(Boolean).join(" · ")
        +(data.diagnostics?.length?"\n"+diagnostic(data):""));
    if(m.segments?.length){
        $("segments").hidden=false;
        label("segmentText",()=>m.segments.map((segment,i)=>{
            const seconds = frame=>(frame/p.sampleRate).toFixed(3);
            return (i+1)+". "+seconds(segment.firstFrame)+"–"+seconds(segment.endFrame)+tr(" 秒"," s")
                +" · "+segment.byteCount+tr(" バイト · "," bytes · ")+tr("フレーム ","frames ")+segment.firstFrame+"–"+segment.endFrame;
        }).join("\n"));
    }
    $("range").hidden=!binary();
    $("offset").value=0;
    $("offset").max=m.size-1;
    label("saveResult",()=>binary()?tr("BIN 保存","Save BIN"):tr("BAS 保存","Save BAS"));
    $("toResult").hidden=$("recovered").hidden=false;
    preview();
}
function preview(){
    if(!result) return;
    if(!binary()) return $("preview").textContent=result.text;
    const b=new Uint8Array(result.bytes);
    const start=Math.max(0,Math.min(b.length-1,Math.trunc(Number($("offset").value))));
    $("preview").textContent=hexPreview(result.bytes,result.meta.startAddress,start,256);
}
function hexPreview(bytes,address,start,count){
    const b=new Uint8Array(bytes),lines=[];
    for(let i=start;i<Math.min(b.length,start+count);i+=16)
        lines.push(hex(address+i)+"  "+Array.from(b.subarray(i,i+16),x=>hex(x).slice(-2)).join(" "));
    return lines.join("\n");
}
$("offset").oninput=preview;
$("saveResult").onclick=()=>{
    const link=document.createElement("a");
    link.download=(result.meta.name||"PROGRAM").replace(/[^\w-]/g,"_")+(binary()?".bin":".bas");
    link.href=URL.createObjectURL(new Blob([binary()?result.bytes:result.text]));
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),60000);
};
let noticeTimer;
for (const [button,target] of [["copyReport","report"],["copyResult","preview"],["copyError","error"]])
    $(button).onclick=async ()=>{
        let extra="";
        if(target==="report" && result?.meta.segments) extra="\n"+JSON.stringify(result.meta.segments);
        if(target==="report" && !$("attempts").hidden)
            extra="\n\n"+tr("詳細診断","Diagnostic details")+"\n"+$("attemptText").textContent;
        try {
            await navigator.clipboard.writeText($(target).textContent+extra);
            clearTimeout(noticeTimer);
            label("notice",()=>tr("コピーしました","Copied to clipboard"));
            noticeTimer=setTimeout(()=>label("notice",()=>""),2000);
        }
        catch { alert(tr("表示を選択してコピーしてください","Select the text and copy it manually.")); }
    };
$("editResult").onclick=()=>{
    const model=$("model").value.toUpperCase();
    if(!confirm(tr(model+" の作成画面を復元結果で置き換えますか？","Replace the "+model+" editor contents with the recovered data?"))) return;
    const data=result;
    clearResult();
    $("makeWav").checked=true;
    configure($("vendor").value,$("model").value);
    if(!binary()) return loadSource(data.text,(data.meta.name||"PROGRAM")+".bas",data.meta.name||"");
    binModel=$("model").value;
    binaryBytes=data.bytes;
    binaryFilename=(data.meta.name||"PROGRAM")+".bin";
    $("binaryFile").value="";
    fileLabel("binaryFile");
    $("name").value=data.meta.name;
    $("address").value=hex(data.meta.startAddress);
    update();
};
startup().catch(storageError);
