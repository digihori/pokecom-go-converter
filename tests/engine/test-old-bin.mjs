import assert from "node:assert/strict";
import {createRequire} from "node:module";
import fixture from "../fixtures/old-bin-fixture.cjs";
globalThis["sharp-s1"]=createRequire(import.meta.url)("../../build/local/engine/sharp/sharp-s1.js");
globalThis.self=globalThis;
await import("../../build/local/sharp-worker.mjs");
let jobId=0,last,stop;
const base={model:"pc-1245",kind:"bin",api:"0.1",vendor:"sharp",channel:"auto"};
const oldModels=["pc-1245","pc-1250","pc-1251","pc-1255"];
self.postMessage=m=>{
    last=m;
    if(stop && m.event==="progress")self.onmessage({data:{...base,op:"cancel",jobId}});
};
async function run(file,op="decode",params={}){
    await self.onmessage({data:{...base,jobId:++jobId,op,file,...params}});
    return last;
}
for(const n of [7,8,81]){
    const file=new Blob([fixture(n)]);
    const r=await run(file,"decode",{detect:true});
    assert.equal(r.event,"result",JSON.stringify(r.diagnostics));
    assert.deepEqual(r.models,oldModels);
    assert.equal(r.meta.name,"TEST");
    assert.equal(r.meta.endAddress,65535);
    assert.deepEqual(new Uint8Array(r.bytes),Uint8Array.from({length:n},(_,i)=>i));
}
const original=new Blob([fixture(8,{tail:"0f"})]);
for(const model of oldModels){
    const decoded=await run(original,"decode",{model,detect:true});
    assert.equal(decoded.event,"result",JSON.stringify(decoded.diagnostics));
    assert.equal(decoded.model,model);
    assert.deepEqual(decoded.models,oldModels);
    assert.equal(decoded.meta.startAddress,65528);
    assert.deepEqual(new Uint8Array(decoded.bytes),Uint8Array.from({length:8},(_,i)=>i));
}
const zeroReserved=await run(new Blob([fixture("8-zero-reserved")]));
assert.equal(zeroReserved.event,"result",JSON.stringify(zeroReserved.diagnostics));
assert.equal(zeroReserved.meta.startAddress,65528);
assert.deepEqual(new Uint8Array(zeroReserved.bytes),Uint8Array.from({length:8},(_,i)=>i));
for(const flip of [18,27]){
    const corrupt=await run(new Blob([fixture("8-zero-reserved",{flip})]));
    assert.equal(corrupt.diagnostics[0]?.code,"CHECKSUM_ERROR");
}
// Include the first checksum reset and the final partial block.
const pcm=new Int8Array(fixture(81,{tail:"0f"}).subarray(44));
for(const steps of [[1],[17,1,304,1111,9],[pcm.length]]){
    const stream=new SharpConverter.BinStream("pc-1245",8000,1,8,pcm.length,0);
    let i=0,j=0;
    while(i<pcm.length){
        const part=pcm.subarray(i,i+steps[j++%steps.length]);
        stream.feed(part,i);
        i+=part.length;
    }
    assert.deepEqual(stream.finish().bytes,Int8Array.from({length:81},(_,k)=>k));
}
for(const [options,code] of [[{flip:9},"CHECKSUM_ERROR"],[{flip:18},"CHECKSUM_ERROR"],[{flip:27},"CHECKSUM_ERROR"],
    [{cut:1},"TRUNCATED_INPUT"],[{tail:"0f0f"},"TRAILING_DATA"],[{tail:"01"},"TRAILING_DATA"]]){
    const r=await run(new Blob([fixture(8,options)]));
    assert.equal(r.diagnostics[0]?.code,code,JSON.stringify(r.diagnostics));
}
const file=new Blob([fixture(8,{lead:4200000,stereo:true,tail:"0f"})]);
const slice=file.slice.bind(file);
file.arrayBuffer=()=>assert.fail("whole-file read");
file.slice=(a,b)=>{assert(b-a<=131072);return slice(a,b)};
stop=true;
assert.equal((await run(file)).event,"cancelled");
stop=false;
const retry=await run(file);
assert.equal(retry.meta.channel,1);
assert.equal(retry.bytes.byteLength,8);
const analysis=await run(file,"analyze",{channel:1});
assert.equal(analysis.meta.startAddress,65528);
assert.equal(analysis.bytes,undefined);
for(const n of [1,7,8,9,79,80,81,1024,65536]){
    const input=Uint8Array.from({length:n},(_,i)=>i);
    const name=n===1?"":n===1024?"TEST123":"TEST";
    const fields={name,startAddress:65536-n,bytes:input.buffer};
    const wav=await run(null,"encode",fields);
    assert.equal(wav.event,"result",JSON.stringify(wav.diagnostics));
    assert.equal(wav.format,"OLD");
    assert.equal(wav.meta.endAddress,65535);
    const b=Buffer.from(wav.bytes);
    assert.equal(b.readUInt32LE(24),48000);
    assert.equal(b.readUInt16LE(22),1);
    assert.equal(b.readUInt16LE(34),8);
    assert.equal(b.length,44+6*(16384+304*(19+n+Math.floor(n/8))));
    if([7,8,81].includes(n)){
        const ref=fixture(n).subarray(44,-512);
        assert.equal(b.length,44+6*ref.length);
        assert(b.subarray(44).every((level,i)=>level===(ref[Math.floor(i/6)]?230:26)));
    }
    const decoded=await run(new Blob([b]));
    assert.equal(decoded.event,"result",JSON.stringify(decoded.diagnostics));
    assert.equal(decoded.meta.startAddress,fields.startAddress);
    assert.equal(decoded.meta.name,name);
    assert.deepEqual(new Uint8Array(decoded.bytes),input);
}
const valid={name:"ABC1234",startAddress:65535,bytes:new ArrayBuffer(1)};
assert.equal((await run(null,"validate",valid)).event,"result");
for(const [change,code] of [[{name:"ABCDEFGH"},"INVALID_NAME"],[{name:"A/B"},"INVALID_NAME"],
    [{bytes:new ArrayBuffer(0)},"ADDRESS_RANGE"],[{bytes:new ArrayBuffer(2)},"ADDRESS_RANGE"],
    [{startAddress:-1},"ADDRESS_RANGE"],[{startAddress:0.5},"ADDRESS_RANGE"]]){
    const r=await run(null,"encode",{...valid,...change});
    assert.equal(r.diagnostics[0]?.code,code);
}
console.log("OLD BIN: reference PCM, 1..65536 byte round trips, name and address checks OK");
console.log("OLD BIN: payload, checksums, truncation, tail, >8 MiB stereo, cancel/retry and analyze OK");
