// Test-only script, outside the PWA. Only synthetic metrics are reported to this host.
(async()=>{
    const rate=Number(new URLSearchParams(location.search).get("rate")||8000);
    if(![8000,44100,48000].includes(rate)) throw Error("Invalid rate");
    const noisy=new URLSearchParams(location.search).has("noise");
    const total=rate*7200;
    const banner=document.createElement("section");
    banner.className="card";
    banner.innerHTML='<h2>SHARP・120分試験</h2><p>合成ROM 64 KiB ／ 試験中はこの画面のままお待ちください。</p><div class="actions"><button class="outline" id="repeat">再試験</button><button class="outline" id="lockTest">ロック試験</button></div><pre style="white-space:pre-wrap" id="log"></pre>';
    banner.querySelector("h2").textContent+=" · "+rate/1000+" kHz"+(noisy?" · 雑音あり":"");
    document.querySelector("main").prepend(banner);
    $("lockTest").disabled=$("repeat").disabled=true;
    const expected=Int8Array.from({length:65536},(_,i)=>i*73+128);
    let running=false,started=0,pass=0,file,lock=false;
    const key="sharp120:"+location.pathname+":"+rate;
    let entries=[];
    try { entries=JSON.parse(localStorage.getItem(key)||"[]"); } catch {}
    const draw=()=>{
        $("log").textContent=entries.filter(e=>e.event!=="progress" || e===entries.at(-1)).slice(-7)
            .map(e=>e.event+" · "+(e.ms/1000).toFixed(1)+" s · "+Math.floor(100*e.frames/total)+"%").join("\n");
    };
    const report=(event,fields={})=>{
        const entry={event,rate,noisy,pass,ms:started?Date.now()-started:0,hidden:document.hidden,frames:event.endsWith("start")?0:$("progress").value,...fields};
        entries.push(entry);
        entries=entries.slice(-80);
        try { localStorage.setItem(key,JSON.stringify(entries)); } catch {}
        draw();
        navigator.sendBeacon("results",JSON.stringify(entry));
    };
    window.addEventListener("pageshow",e=>report("pageshow",{persisted:e.persisted}));
    window.addEventListener("pagehide",e=>report("pagehide",{persisted:e.persisted}));
    document.addEventListener("visibilitychange",()=>report(document.hidden?"hidden":"visible"));
    const previousLifecycle=entries.some(e=>e.event==="lock-start");
    report("loaded");
    const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    async function run(withLock){
        if (running) return;
        running=true;
        entries=[];
        lock=withLock;
        $("lockTest").disabled=$("repeat").disabled=true;
        started=Date.now();
        pass++;
        report(lock?"lock-start":"start");
        try{
            const transfer=new DataTransfer();
            transfer.items.add(file);
            $("recording").files=transfer.files;
            $("recording").dispatchEvent(new Event("change"));
            $("decode").click();
            let bucket=0;
            while(!$("cancel").disabled){
                await wait(100);
                if($("progress").value>=bucket+total/10){
                    bucket=$("progress").value;
                    report("progress");
                }
            }
            const ok=result?.bytes?.byteLength===65536 && result.meta.name==="ROM" &&
                result.meta.startAddress===0 && result.meta.endAddress===65535 &&
                result.meta.pcm.totalFrames===total && $("progress").value===total &&
                result.meta.pcm.sampleRate===rate && (rate===8000 || (result.meta.channel===1 &&
                result.meta.pcm.channels===2 && result.meta.pcm.bits===16)) &&
                new Int8Array(result.bytes).every((v,i)=>v===expected[i]);
            report(ok?"PASS":"FAIL",{size:result?.bytes?.byteLength||0});
        } catch(e){report("error",{type:e.name})}
        finally{running=false;$("lockTest").disabled=$("repeat").disabled=false}
    }
    $("repeat").onclick=()=>run(false);
    $("lockTest").onclick=()=>run(true);
    try{
        await wait(700);
        $("readWav").checked=true;
        $("kind").value="bin";
        configure("sharp","pc-1360k");
        await switchContext();
        report("encode");
        const encoded=await new Promise(resolve=>requestJob("sharp",{op:"encode",model:"pc-1360k",kind:"bin",name:"ROM",startAddress:0,bytes:expected.buffer},resolve));
        if(!encoded.bytes) return report("encode-failed");
        if(rate!==8000) {
            $("track").value="1";
            file=highRateFixture(encoded.bytes,rate,noisy);
        } else {
            const header=new Uint8Array(encoded.bytes,0,44).slice();
            const view=new DataView(header.buffer);
            const n=view.getUint32(40,true);
            const frames=57600000,start=36000137;
            view.setUint32(4,frames+36,true);
            view.setUint32(40,frames,true);
            const chunk=new Blob([new Uint8Array(65536).fill(128)]);
            const silence=len=>new Blob([...Array(Math.floor(len/chunk.size)).fill(chunk),chunk.slice(0,len%chunk.size)]);
            file=new File([header,silence(start),new Uint8Array(encoded.bytes,44,n),silence(frames-start-n)],
                "sharp120.wav",{type:"audio/wav"});
        }
        report("ready",{size:file.size});
        if(new URLSearchParams(location.search).has("profile")){
            banner.querySelector("h2").textContent+=" · 速度測定";
            started=Date.now();
            const worker=new Worker("mobile-profile.mjs",{type:"module"});
            worker.onerror=()=>{report("profile-error");worker.terminate()};
            worker.onmessage=({data})=>{
                report(data.event,data);
                if(data.event.startsWith("profile-")){
                    worker.terminate();
                    banner.querySelector("p").textContent=data.event;
                }
            };
            worker.postMessage({file,noisy});
            return;
        }
        await wait(rate===8000?1500:6000);
        $("lockTest").disabled=$("repeat").disabled=false;
        banner.querySelector("p").textContent="ロック試験は進捗が10%以上になってからロックし、15秒後に復帰してください。";
        if(previousLifecycle) report("reloaded");
        else if(location.hash==="#lock") report("lock-ready");
        else await run(false);
    }catch(e){report("setup-error",{type:e.name})}
})();
