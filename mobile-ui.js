// Additional device checks, served instead of mobile-real.js with TEST_UI=1.
(async()=>{
    const send=(event,fields={})=>fetch("results",{method:"POST",body:JSON.stringify({event,...fields,hidden:document.hidden})});
    const check=(ok,reason)=>{if(!ok)throw Error(reason)};
    const wait=ms=>new Promise(r=>setTimeout(r,ms));
    async function until(condition,reason){
        const start=performance.now();
        while(!condition()){
            check(performance.now()-start<15000,reason);
            await wait(30);
        }
    }
    const panel=document.createElement("section");
    panel.className="card";
    document.querySelector("main").prepend(panel);
    const select=(id,value)=>{
        $(id).value=value;
        $(id).dispatchEvent(new Event("change"));
    };
    function file(id,name,bytes){
        const dt=new DataTransfer();
        dt.items.add(new File([bytes],name));
        $(id).files=dt.files;
        $(id).dispatchEvent(new Event("change"));
    }
    const blobs=new Map(),create=URL.createObjectURL,click=HTMLAnchorElement.prototype.click;
    async function save(id,ext){
        let link;
        try{
            HTMLAnchorElement.prototype.click=function(){link=this};
            if ($(id) instanceof HTMLAnchorElement) click.call($(id));
            else $(id).click();
            check($("saveDialog").open,"dialog");
            if(id==="saveResult"){
                check($("saveFormat").value==="dmp","defaultDmp");
                if(ext!=="dmp")select("saveFormat",ext);
            }
            $("saveName").value="bad/name";
            $("confirmSave").click();
            check(!link && $("saveError").textContent,"validation");
            $("saveName").value="試験 1."+ext.toUpperCase();
            $("confirmSave").click();
            check(link?.download==="試験 1."+ext,"name");
            return await blobs.get(link.href).arrayBuffer();
        }finally{HTMLAnchorElement.prototype.click=click}
    }
    const ready=()=>until(()=>$("download").hasAttribute("href"),"encode");
    async function leader(){
        const raw=await save("download","wav");
        check(audio.src===$("download").href,"sameWav");
        check(new DataView(raw).getUint32(24,true)===48000,"rate");
        check(new Uint8Array(raw,44).every(v=>v===26 || v===230),"wave");
        const ctx=new OfflineAudioContext(1,48000,48000);
        const pcm=(await ctx.decodeAudioData(raw)).getChannelData(0);
        let x=0,y=0;
        for(let i=4800;i<9600;i++){
            x+=pcm[i]*Math.cos(Math.PI*i/6);
            y+=pcm[i]*Math.sin(Math.PI*i/6);
        }
        const amplitude=Math.hypot(x,y)/2400;
        check(amplitude>0.5,"amplitude");
        return {amplitude:+amplitude.toFixed(4)};
    }
    async function roundtrip(model,name,text,addr,expected){
        $("makeWav").click();
        select("vendor","sharp");
        select("model",model);
        select("kind","bin");
        file("binaryFile",name,text);
        await ready();
        check($("address").value===addr,"address");
        const rows=$("binaryPreview").textContent.split("\n");
        check(rows.length===Math.ceil(expected.length/16),"length");
        if(rows.length>100){
            const view=$("binaryPreview");
            view.scrollTop=view.scrollHeight;
            view.scrollLeft=view.scrollWidth;
            check(view.scrollTop>0 && view.scrollLeft>0,"scroll");
        }
        const metrics=await leader();
        const wav=blobs.get($("download").href);
        $("readWav").click();
        select("decodeVendor","sharp");
        file("recording","TEST.wav",wav);
        $("decode").click();
        await until(()=>$("cancel").disabled,"timeout");
        check(result?.kind==="bin" && result.meta.startAddress===parseInt(addr,16),"decode");
        check(result.meta.name===name.split(".")[0],"tapeName");
        for(const ext of ["dmp","hex"]){
            const dump=new TextDecoder().decode(await save("saveResult",ext));
            check(dump===$("preview").textContent+"\n","savedDump");
        }
        const bytes=new Uint8Array(await save("saveResult","bin"));
        check(expected.length===bytes.length && expected.every((b,i)=>b===bytes[i]),"bytes");
        return {...metrics,bytes:bytes.length};
    }
    await send("ready",{iphone:/iPhone/.test(navigator.userAgent),android:/Android/.test(navigator.userAgent),width:innerWidth});
    let passed=0;
    const tests=[
        ["steps",async()=>{
            select("vendor","casio");
            $("sample").click();
            check(!$("memory") && document.querySelectorAll("#stepGauges meter").length===1,"gauge");
            for(const n of [175,393]){
                $("source").value=Array.from({length:n},(_,i)=>(i+1)+" END").join("\n");
                $("source").dispatchEvent(new Event("input"));
                await ready();
                check($("stepMeter").value===Math.min(1568,n*4) && $("stepNotice").hidden===(n===175),"stepLimit");
                check(new DataView(await save("download","wav")).getUint32(24,true)===22050,"casioRate");
            }
            return {steps:1572};
        }],
        ["editor",async()=>{
            check(!document.querySelector("#saveLocal,#browse,#library,#editResult,#offset,#saved"),"obsolete");
            $("sample").click();
            await ready();
            check(audio.src===$("download").href,"casio");
            const bas=await save("export","bas");
            check(new TextDecoder().decode(bas)===$("source").value,"text");
            select("vendor","sharp");
            select("model","pc-1245");
            $("sample").click();
            await ready();
            return leader();
        }],
        ["dump",()=>roundtrip("pc-1245","ROM.dmp","C202: 0304\nC200 01 02","C200",[1,2,3,4])],
        ["intel",()=>roundtrip("pc-1401","ROM1234.hex",":04C200000102030430\n:00000001FF","C200",[1,2,3,4])],
        ["raw",async()=>{
            const expected=new Uint8Array(await (await fetch("expected/12")).arrayBuffer());
            $("makeWav").click();
            select("model","pc-1360k");
            select("kind","bin");
            $("address").value="C030";
            file("binaryFile","ROM.bin",expected);
            await ready();
            const view=$("binaryPreview");
            check(view.textContent.split("\n").length===Math.ceil(expected.length/16),"rows");
            view.scrollTop=view.scrollHeight;
            view.scrollLeft=view.scrollWidth;
            check(view.scrollTop>0 && view.scrollLeft>0,"scroll");
            const dump=view.textContent.split("\n").map(row=>row.slice(6)).join(" ").split(" ");
            check(dump.length===expected.length && dump.every((b,i)=>parseInt(b,16)===expected[i]),"dump");
            let copied;
            const clipboard=Object.getOwnPropertyDescriptor(navigator,"clipboard");
            try{
                Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async text=>{copied=text}}});
                $("copyBinary").click();
                check(copied===view.textContent,"copy");
            }finally{
                if(clipboard)Object.defineProperty(navigator,"clipboard",clipboard);
                else delete navigator.clipboard;
            }
            return {bytes:expected.length};
        }]
    ];
    URL.createObjectURL=blob=>{const url=create.call(URL,blob);blobs.set(url,blob);return url};
    for(const [name,test] of tests){
        panel.textContent="画面試験中 "+name;
        try{
            const metrics=await test();
            check(document.documentElement.scrollWidth<=innerWidth+1,"layout");
            await send("pass",{name,...metrics});
            passed++;
        }catch(e){
            $("saveDialog").close();
            await send("fail",{name,reason:/^[a-zA-Z]+$/.test(e.message)?e.message:e.name});
        }
    }
    URL.createObjectURL=create;
    blobs.clear();
    panel.textContent="画面試験完了 "+passed+"/"+tests.length+" PASS";
    await send("complete",{passed});
})();
