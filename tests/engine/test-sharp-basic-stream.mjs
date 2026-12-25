// Synthetic PCM from the bundled encoder. No device recordings required.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
const engine=createRequire(import.meta.url)("../../build/local/engine/sharp/sharp-s1.js");
globalThis["sharp-s1"]=engine;
globalThis.self=globalThis;
await import("../../build/local/sharp-worker.mjs");
const models=["pc-1245","pc-1401","pc-1360k"];
const text='10 PRINT "STREAM"\n20 END';
let id=0;

function fixture(wav,rate,lead,channels=2,bits=16,track=null) {
    const input=new Uint8Array(wav.buffer,wav.byteOffset+44,new DataView(wav.buffer,wav.byteOffset).getUint32(40,true));
    const n=lead+Math.floor(input.length*rate/8000)+4096;
    const width=bits/8, stride=channels*width;
    const bytes=new Uint8Array(44+n*stride);
    bytes.set(wav.subarray(0,44));
    const view=new DataView(bytes.buffer);
    for(const [i,value] of [[4,bytes.length-8],[24,rate],[28,rate*stride],[40,n*stride]])view.setUint32(i,value,true);
    for(const [i,value] of [[22,channels],[32,stride],[34,bits]])view.setUint16(i,value,true);
    if(bits===8) bytes.fill(128,44);
    for(let i=lead;i<n-4096;i++){
        const sample=input[Math.floor((i-lead)*8000/rate)];
        for(let c=0;c<channels;c++){
            if(track!==null && c!==track)continue;
            const at=44+i*stride+c*width;
            if(bits===16)view.setInt16(at,(sample-128)*200,true);
            else bytes[at]=sample;
        }
    }
    return {bytes,pcm:new Int8Array(bytes.buffer,44),n,rate,channels,bits,stride};
}

function stream(model,f,step,channel=null) {
    const decoder=new engine.BasicStream(model,f.rate,f.channels,f.bits,f.n,channel);
    for(let i=0;i<f.n;){
        const end=Math.min(i+(step || 1+(i*13+17)%7919),f.n);
        decoder.feed(f.pcm.subarray(i*f.stride,end*f.stride),i);
        i=end;
    }
    return decoder.finish();
}

async function worker(model,file,channel,op="decode",cancel=false) {
    const job={op,jobId:++id,api:"0.1",vendor:"sharp",kind:"basic",file,model,channel};
    let last,frames=0;
    self.postMessage=m=>{
        if(m.event==="progress"){
            assert(m.processedFrames>frames && m.processedFrames<=m.totalFrames);
            frames=m.processedFrames;
            if(cancel)self.onmessage({data:{...job,op:"cancel"}});
        }
        last=m;
    };
    await self.onmessage({data:job});
    if(cancel)assert.equal(last.event,"cancelled");
    if(last.event==="result")assert.equal(frames,last.meta.pcm.totalFrames);
    return last;
}
for(const model of models){
    const wav=engine.encodeBasic(model,"TEST",text);
    const expected=engine.decodeBasic(model,wav);
    for(const rate of [8000,16000,24000,32000,44100,48000]){
        const f=fixture(wav,rate,137,rate===8000?1:2,rate===8000?8:16);
        const whole=engine.decodeBasic(model,new Int8Array(f.bytes.buffer));
        assert.deepEqual(whole,expected);
        for(const step of [1,0,65536,f.n])assert.deepEqual(stream(model,f,step),whole);
    }
    console.log(model,"6 rates, 1-frame, irregular, 65536 and single feed matched original");
    const short=fixture(wav,8000,0,1,8);
    // Cut within a signal while leaving the RIFF container self-consistent.
    // Ending the current feed is not the end of the recording.
    const cut=short.bytes.slice(0,44+Math.floor((short.n-4096)*0.8));
    const header=new DataView(cut.buffer);
    header.setUint32(4,cut.length-8,true);
    header.setUint32(40,cut.length-44,true);
    const partial=await worker(model,new File([cut],"cut.wav"),"auto");
    assert.equal(partial.event,"error");
    assert.equal(partial.text,undefined);
    const d=new engine.BasicStream(model,8000,1,8,short.n,null);
    assert.throws(()=>d.feed(short.pcm.subarray(0,1),1));
    d.feed(short.pcm.subarray(0,10),0);
    assert.throws(()=>d.finish(),/TRUNCATED_INPUT/);
    d.cancel();
    assert.throws(()=>d.feed(short.pcm.subarray(10),10));
    for(const [rate,track] of [[44100,0],[48000,1]]){
        const f=fixture(wav,rate,rate*50+137,2,16,track);
        const file=new File([f.bytes],"long.wav");
        assert(file.size>8*1024*1024);
        let largest=0;
        const slice=file.slice.bind(file);
        file.slice=(a,b)=>{largest=Math.max(largest,b-a);assert(b-a<=262144);return slice(a,b)};
        file.arrayBuffer=()=>assert.fail("whole file read");
        await worker(model,file,track,"decode",true);
        const result=await worker(model,file,track);
        assert.equal(result.event,"result",JSON.stringify(result.diagnostics));
        assert.equal(result.text,expected.text);
        assert.equal(result.meta.name,"TEST");
        assert.equal(result.meta.size,expected.size);
        const info=await worker(model,file,track,"analyze");
        assert.deepEqual(info.meta,result.meta);
        assert.equal(info.text,undefined);
        assert.equal((await worker(model,file,1-track)).event,"error");
        assert.equal((await worker(model,file.slice(0,-1),track)).event,"error");
        console.log(model,rate,file.size,"bytes, largest slice",largest,"cancel/retry, analyze, channel and truncation passed");
    }
}

// A signal fragment after a complete OLD transfer can look like a new byte.
const oldModel="pc-1251";
const oldWav=engine.encodeBasic(oldModel,"TEST",text);
const expected=engine.decodeBasic(oldModel,oldWav);
const recording=fixture(oldWav,48000,0,1,8);
const tailStart=recording.bytes.length-4096;
const withTail=recording.bytes.slice(0,tailStart+24);
withTail.fill(228,tailStart,tailStart+12);
withTail.fill(28,tailStart+12);
const header=new DataView(withTail.buffer);
header.setUint32(4,withTail.length-8,true);
header.setUint32(40,withTail.length-44,true);
const pcm=new Int8Array(withTail.buffer,44);
const strictDecoder=new engine.BasicStream(oldModel,48000,1,8,pcm.length,null);
strictDecoder.feed(pcm,0);
assert.throws(()=>strictDecoder.finish(),/SIGNAL_DECODE SYNCHRONIZATION_LOST/);
strictDecoder.cancel();
const recovered=await worker(oldModel,new File([withTail],"old-tail.wav"),"auto");
assert.equal(recovered.event,"result",JSON.stringify(recovered.diagnostics));
assert.equal(recovered.text,expected.text);
assert.equal(recovered.meta.size,expected.size);
assert.equal(recovered.meta.pcm.totalFrames,pcm.length);

// This program puts F0 in the eighth slot of its final OLD BASIC block.
const blockText='10 PRINT "AAAAA"\n20 END';
const complete=engine.encodeBasic(oldModel,"TEST",blockText);
const framesPerByte=304; // 8 kHz OLD waveform
const withoutChecksum=new Uint8Array(complete.slice(0,-framesPerByte));
const endHeader=new DataView(withoutChecksum.buffer);
endHeader.setUint32(4,withoutChecksum.length-8,true);
endHeader.setUint32(40,withoutChecksum.length-44,true);
const terminal=await worker(oldModel,new Blob([withoutChecksum]),"auto");
assert.equal(terminal.event,"result",JSON.stringify(terminal.diagnostics));
assert.equal(terminal.text,engine.decodeBasic(oldModel,complete).text);
const badChecksum=new Uint8Array(complete);
// Replace the checksum waveform with the preceding F0 waveform.
badChecksum.copyWithin(badChecksum.length-framesPerByte,-2*framesPerByte,-framesPerByte);
const corrupt=await worker(oldModel,new Blob([badChecksum]),"auto");
assert.equal(corrupt.event,"error");
assert.equal(corrupt.diagnostics[0].params.cause,"CHECKSUM_ERROR");

// Optional long recording: use a virtual silent prefix to avoid allocating
// an entire hour of PCM in the fixture generator. Read via the Worker as usual.
if(process.env.LONG_BASIC==="1") for(const model of models){
    const rate=48000, n=3600*rate;
    const tail=fixture(engine.encodeBasic(model,"TEST",text),rate,137,2,16);
    const header=tail.bytes.slice(0,44);
    const view=new DataView(header.buffer);
    view.setUint32(4,36+n*4,true);
    view.setUint32(40,n*4,true);
    let reads=0;
    class LongRecording extends Blob {
        get size(){return 44+n*4}
        slice(start,end){
            assert(end-start<=262144);
            if(start<44)return new Blob([header.slice(start,end)]);
            const bytes=new Uint8Array(end-start);
            const offset=this.size-tail.pcm.length;
            if(end>offset)bytes.set(tail.pcm.subarray(Math.max(0,start-offset),end-offset),Math.max(0,offset-start));
            reads++;
            return new Blob([bytes]);
        }
    }
    const start=performance.now();
    const result=await worker(model,new LongRecording(),"auto");
    assert.equal(result.event,"result",JSON.stringify(result.diagnostics));
    assert.equal(result.meta.pcm.totalFrames,n);
    assert.match(result.text,/STREAM/);
    assert.equal(reads,Math.ceil(n/65536));
    console.log(model,"60 min",reads,"PCM slices",(performance.now()-start).toFixed(0),"ms");
}
