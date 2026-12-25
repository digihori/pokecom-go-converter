// Exercise the normal UI. Verify the exact Blob passed to the download link.
(async()=>{
    const panel=document.createElement("section");
    panel.className="card";
    document.querySelector("main").prepend(panel);
    const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    const send=(event,fields={})=>fetch("results",{method:"POST",body:JSON.stringify({event,...fields,hidden:document.hidden})});
    const decodeId=id=>document.getElementById("decodeVendor")?({vendor:"decodeVendor",model:"decodeModel",kind:"decodeKind"}[id]||id):id;
    const change=(id,value)=>{
        id=decodeId(id);
        $(id).value=value;
        $(id).dispatchEvent(new Event("change"));
    };
    const check=(ok,reason)=>{if(!ok)throw Error(reason)};
    const read=async()=>{
        const t=performance.now();
        while(!$("cancel").disabled){
            if(performance.now()-t>600000){$("cancel").click();throw Error("timeout")}
            await wait(20);
        }
        check(result && !$("recovered").hidden,($("report").textContent.match(/[A-Z_]{5,}/g)||[]).at(-1)||"decode");
    };
    let manual=false,regression=false;
    async function verify(c,expected){
        check(result.vendor===c.vendor && result.kind===c.kind && result.format===c.format,"format");
        check(result.meta.pcm.sampleRate===c.rate,"rate");
        if(!manual)check(result.models.includes(c.model),"model");
        if(!manual && result.model!==c.model){ change("candidateModel",c.model); await read(); }
        check(manual?$(decodeId("model")).value===c.model && $(decodeId("kind")).value===c.kind:
            $("candidateModel").value===c.model,"selection");
        if(c.kind==="bin")check(result.meta.startAddress===c.start && result.meta.endAddress===c.start+c.size-1,"address");
        if(regression){
            check($("decodeModel").parentElement.hidden===!manual && $("decodeKind").parentElement.hidden===!manual,"controls");
            check($("resultSource").textContent.includes(c.name),"recording");
            if(c.kind==="bin"){
                const view=$("preview");
                const rows=view.textContent.split("\n");
                check(rows.length===Math.ceil(expected.length/16),"rows");
                rows.forEach((row,i)=>{
                    const [address,...values]=row.trim().split(/ +/);
                    check(parseInt(address,16)===c.start+16*i && values.length===Math.min(16,expected.length-16*i) &&
                        values.every((b,j)=>parseInt(b,16)===expected[16*i+j]),"dump");
                });
                view.scrollTop=view.scrollHeight;
                view.scrollLeft=view.scrollWidth;
                check(view.scrollTop>0 && view.scrollLeft>0,"scroll");
            }
            const previous=result,source=$("source").value,wav=$("download").href;
            change("vendor",c.vendor==="casio"?"sharp":"casio");
            check(!$("previousResult").hidden,"previous");
            $("makeWav").click();
            check($("source").value===source && $("download").href===wav && !$("writer").hidden,"writer");
            $("readWav").click();
            check(result===previous && !$("recovered").hidden,"retain");
        }
        const create=URL.createObjectURL,click=HTMLAnchorElement.prototype.click;
        let output,filename;
        try{
            URL.createObjectURL=blob=>{output=blob;return create.call(URL,blob)};
            HTMLAnchorElement.prototype.click=function(){filename=this.download};
            $("saveResult").click();
            if(regression){
                check($("saveDialog").open,"dialog");
                $("cancelSave").click();
                check(!filename,"cancelSave");
                $("saveResult").click();
                $("saveName").value="復元 "+c.index;
                check(document.documentElement.scrollWidth<=innerWidth+1,"dialogWidth");
            }
            if(c.kind==="bin" && $("saveFormat")){
                check($("saveFormat").value==="dmp","defaultFormat");
                change("saveFormat","bin");
            }
            if($("saveDialog")?.open)$("confirmSave").click();
        }finally{URL.createObjectURL=create;HTMLAnchorElement.prototype.click=click}
        check(filename?.endsWith(c.kind==="bin"?".bin":".bas"),"extension");
        if(regression){
            check(filename==="復元 "+c.index+(c.kind==="bin"?".bin":".bas"),"rename");
            change("vendor",c.vendor);
            change("model",c.model);
            change("kind",c.kind);
        }
        const data=new Uint8Array(await output.arrayBuffer());
        check(data.length===expected.length && data.every((v,i)=>expected[i]===v),"content");
        check(document.documentElement.scrollWidth<=innerWidth+1,"layout");
    }
    async function test(c){
        const {index}=c;
        panel.textContent=(manual?"手動 ":"自動 ")+(index+1)+"/14  "+c.name+"  試験中（この画面のままお待ちください）";
        await send("start",{index,manual});
        change("language",index%2?"en":"ja");
        if(manual){
            change("vendor",c.vendor);
            change("model",c.model);
            change("kind",c.kind);
        }else {change("vendor",c.vendor);change("model",$(decodeId("model")).options[0].value);change("kind","basic")}
        const expected=new Uint8Array(await (await fetch("expected/"+index)).arrayBuffer());
        const response=await fetch("wav/"+index);
        const file=new File([await response.blob()],c.name,{type:"audio/wav"});
        check(file.size===c.length,"size");
        const dt=new DataTransfer();
        dt.items.add(file);
        $("recording").files=dt.files;
        $("recording").dispatchEvent(new Event("change"));
        if(!manual && (index===0||index===12)){
            $("decode").click();
            await wait(15);
            $("cancel").click();
            check($("cancel").disabled && !result,"cancel");
        }
        const original=requestJob;
        let attempts=0,probeMs=0;
        const started=performance.now();
        requestJob=(...args)=>{
            if(!attempts++)probeMs=Math.round(performance.now()-started);
            return original(...args);
        };
        try{
            $("decode").click();
            await read();
        }finally{requestJob=original}
        const ms=Math.round(performance.now()-started);
        await verify(c,expected);
        if(c.vendor==="casio"){
            if(manual){change("model","PB-110");$("decode").click();await read()}
            await verify({...c,model:"PB-110"},expected);
        }
        await send("pass",{index,manual,ms,attempts,probeMs,bytes:expected.length,rate:c.rate});
        $("recording").value="";
        clearResult();
    }
    document.addEventListener("visibilitychange",()=>send("visibility"));
    await send("ready",{android:/Android/.test(navigator.userAgent),chrome:navigator.userAgent.match(/Chrome\/([\d.]+)/)?.[1],iphone:/iPhone/.test(navigator.userAgent),safari:/Version.*Safari/.test(navigator.userAgent),width:innerWidth});
    await wait(700);
    $("readWav").checked=true;
    const settings=await (await fetch("cases")).json();
    regression=settings.regression;
    const cases=settings.cases;
    const modes=regression?[false,true]:[settings.manual];
    let passed=0;
    for(manual of modes){
        $("autoDetect").checked=!manual;
        $("autoDetect").dispatchEvent(new Event("change"));
        $("readWav").dispatchEvent(new Event("change"));
        for(const c of cases){
            try{await test(c);passed++}
            catch(e){
                $("saveDialog")?.close();
                await send("fail",{index:c.index,manual,reason:/^[a-zA-Z_]+$/.test(e.message)?e.message:e.name});
            }
        }
    }
    panel.textContent="実録音試験完了  "+passed+"/"+(cases.length*modes.length)+" PASS";
    await send("complete",{passed});
})();
