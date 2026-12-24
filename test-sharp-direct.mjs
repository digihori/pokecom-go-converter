// Exercise the normal Worker and its actual bundled decoders in Node.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
const core=createRequire(import.meta.url)("./build/local/engine/sharp/sharp-s1.js");
globalThis["sharp-s1"]=core;
globalThis.self=globalThis;
await import("./build/local/sharp-worker.mjs");
assert.equal(SharpConverter.getVersion().version,"s3-bin-1");
const used=new Set();
for(const name of ["DirectBinStream","BinStream"]){
    const proto=core[name].prototype, feed=proto.feed;
    proto.feed=function(...args){used.add(name);return feed.apply(this,args)};
}
const model="pc-1360k", body=Int8Array.from({length:121},(_,i)=>i*73+128);
const source=core.encodeBin(model,"ROM",0x2000,body);
function fixture(rate,bits,bad=false){
    const n=Math.floor((source.length-44)*rate/8000)+4096;
    const width=bits/8, data=new Uint8Array(44+n*width);
    data.set(source.subarray(0,44));
    const view=new DataView(data.buffer);
    view.setUint32(4,data.length-8,true);
    view.setUint32(24,rate,true);
    view.setUint32(28,rate*width,true);
    view.setUint16(32,width,true);
    view.setUint16(34,bits,true);
    view.setUint32(40,n*width,true);
    for(let i=0;i<n;i++){
        const v=source[44+Math.floor(i*8000/rate)];
        const x=v===undefined || (bad && i>n/2 && i<n/2+2048)?128:v&255;
        if(bits===8)data[44+i]=x;
        else view.setInt16(44+2*i,(x-128)*120,true);
    }
    return new File([data],"ROM.wav");
}
let last,jobId=0;
self.postMessage=m=>{last=m};
async function check(rate,bits,direct,bad=false){
    used.clear();
    const file=fixture(rate,bits,bad);
    await self.onmessage({data:{jobId:++jobId,op:"decode",api:"0.1",vendor:"sharp",model,kind:"bin",channel:0,file}});
    assert.deepEqual([...used],[direct?"DirectBinStream":"BinStream"]);
    assert.equal(last.event,bad?"error":"result",JSON.stringify(last.diagnostics));
    if(!bad){
        assert.deepEqual(new Int8Array(last.bytes),body);
        assert.equal(last.meta.startAddress,0x2000);
        assert.equal(last.meta.endAddress,0x2078);
    }
}
for(const rate of [44100,48000]){
    await check(rate,16,true);
    await check(rate,16,true,true);
    await check(rate,8,false);
}
await check(8000,8,false);
const wasm=globalThis.WebAssembly;
try {
    globalThis.WebAssembly=undefined;
    await check(44100,16,false);
    globalThis.WebAssembly={CompileError:wasm.CompileError,Module:class {
        constructor(){throw new wasm.CompileError("SIMD unavailable")}
    }};
    await check(48000,16,false);
} finally {globalThis.WebAssembly=wasm}
console.log("SHARP direct, damaged PCM, 8-bit and Wasm fallback passed");
