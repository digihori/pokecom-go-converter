// Exercise the normal UI. Verify the exact Blob passed to the download link.
(async()=>{
    const panel=document.createElement("section");
    panel.className="card";
    document.querySelector("main").prepend(panel);
    const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    const send=(event,fields={})=>fetch("results",{method:"POST",body:JSON.stringify({event,...fields,hidden:document.hidden})});
    const change=(id,value)=>{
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
    let manual=false;
    async function verify(c,expected){
        check(result.vendor===c.vendor && result.kind===c.kind && result.format===c.format,"format");
        check(result.meta.pcm.sampleRate===c.rate,"rate");
        if(!manual)check(result.models.includes(c.model),"model");
        if(!manual && result.model!==c.model){ change("candidateModel",c.model); await read(); }
        check($("model").value===c.model && $("kind").value===c.kind,"selection");
        if(c.kind==="bin")check(result.meta.startAddress===c.start && result.meta.endAddress===c.start+c.size-1,"address");
        const create=URL.createObjectURL,click=HTMLAnchorElement.prototype.click;
        let output,filename;
        try{
            URL.createObjectURL=blob=>{output=blob;return create.call(URL,blob)};
            HTMLAnchorElement.prototype.click=function(){filename=this.download};
            $("saveResult").click();
        }finally{URL.createObjectURL=create;HTMLAnchorElement.prototype.click=click}
        check(filename?.endsWith(c.kind==="bin"?".bin":".bas"),"extension");
        const data=new Uint8Array(await output.arrayBuffer());
        check(data.length===expected.length && data.every((v,i)=>expected[i]===v),"content");
        check(document.documentElement.scrollWidth<=innerWidth+1,"layout");
    }
    async function test(c){
        const {index}=c;
        panel.textContent=(index+1)+"/14  "+c.name+"  試験中（この画面のままお待ちください）";
        await send("start",{index});
        change("language",index%2?"en":"ja");
        if(manual){
            change("vendor",c.vendor);
            change("model",c.model);
            change("kind",c.kind);
        }else {change("vendor",c.vendor);change("model",$("model").options[0].value);change("kind","basic")}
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
        await send("pass",{index,ms,attempts,probeMs,bytes:expected.length,rate:c.rate});
        $("recording").value="";
        clearResult();
    }
    document.addEventListener("visibilitychange",()=>send("visibility"));
    await send("ready",{android:/Android/.test(navigator.userAgent),chrome:navigator.userAgent.match(/Chrome\/([\d.]+)/)?.[1],iphone:/iPhone/.test(navigator.userAgent),safari:/Version.*Safari/.test(navigator.userAgent),width:innerWidth});
    await wait(700);
    $("readWav").checked=true;
    const settings=await (await fetch("cases")).json();
    manual=settings.manual;
    $("autoDetect").checked=!manual;
    await switchContext();
    const cases=settings.cases;
    let passed=0;
    for(const c of cases){
        try{await test(c);passed++}
        catch(e){await send("fail",{index:c.index,reason:/^[a-zA-Z_]+$/.test(e.message)?e.message:e.name})}
    }
    panel.textContent="実録音試験完了  "+passed+"/"+cases.length+" PASS";
    await send("complete",{passed});
})();
