const assert=require("node:assert/strict");
const core=require("./build/local/engine/sharp/sharp-s1.js");

// Measure the actual player in Chrome without sending sound to the speakers.
module.exports=async function testPlayback(page){
    const el=id=>page.locator("#"+id);
    await page.evaluate(()=>{
        const ctx=new AudioContext({sampleRate:48000});
        const analyser=ctx.createAnalyser();
        analyser.fftSize=4096;
        const mute=ctx.createGain();
        mute.gain.value=0;
        ctx.createMediaElementSource(audio).connect(analyser).connect(mute).connect(ctx.destination);
        window.meter={ctx,analyser,blobs:new Map()};
        const create=URL.createObjectURL;
        URL.createObjectURL=blob=>{
            const id=create.call(URL,blob);
            meter.blobs.set(id,blob);
            return id;
        };
    });
    await el("makeWav").check();
    await el("vendor").selectOption("sharp");
    const bin=Buffer.from(Array.from({length:512},(_,i)=>i&255));
    for(const [model,kind] of [["pc-1245","basic"],["pc-1401","basic"],["pc-1360k","basic"],["pc-1245","bin"],["pc-1401","bin"]]){
        await el("model").selectOption(model);
        await el("kind").selectOption(kind);
        if(kind==="basic")await el("sample").click();
        else {
            await el("binaryFile").setInputFiles({name:"TEST.bin",mimeType:"application/octet-stream",buffer:bin});
            await el("address").fill("8000");
        }
        await page.waitForSelector("#download[href]");
        await page.evaluate(()=>meter.ctx.resume());
        await el("play").click();
        await page.waitForFunction(()=>audio.currentTime>0.45);
        const out=await page.evaluate(async()=>{
            const {ctx,analyser,blobs}=meter;
            const samples=new Float32Array(analyser.fftSize);
            analyser.getFloatTimeDomainData(samples);
            let sin=0,cos=0;
            for(let i=0;i<samples.length;i++){
                const phase=2*Math.PI*i*4000/ctx.sampleRate;
                sin+=samples[i]*Math.sin(phase);
                cos+=samples[i]*Math.cos(phase);
            }
            const bytes=async id=>Array.from(new Uint8Array(await blobs.get(id).arrayBuffer()));
            return {level:2*Math.hypot(sin,cos)/samples.length,play:await bytes(audio.src),download:await bytes($("download").href),
                duration:audio.duration,source:$("source").value,name:$("name").value};
        });
        await el("play").click();
        const original=Buffer.from(kind==="basic"?core.encodeBasic(model,out.name,out.source):
            core.encodeBin(model,out.name,0x8000,new Int8Array(bin)));
        const play=Buffer.from(out.play);
        console.log(model,kind,play.readUInt32LE(24),"Hz, 4 kHz amplitude",out.level.toFixed(4));
        assert(out.level>0.5);
        assert.equal(play.readUInt32LE(24),24000);
        assert.equal(play.length-44,(original.length-44)*3);
        for(let i=44,j=44;i<original.length;i++,j+=3)
            assert(play[j]===original[i] && play[j+1]===original[i] && play[j+2]===original[i]);
        assert.deepEqual(Buffer.from(out.download),original);
        assert(Math.abs(out.duration-(original.length-44)/8000)<0.001);
    }
    await el("vendor").selectOption("casio");
    await el("sample").click();
    await page.waitForSelector("#download[href]");
    assert(await page.evaluate(()=>audio.src===$("download").href));
    await page.evaluate(()=>meter.ctx.close());
};
