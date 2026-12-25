import assert from "node:assert/strict";
import {probe} from "../../site/prefix.mjs";
import old from "../fixtures/old-bin-fixture.cjs";
import core from "../../build/local/engine/sharp/sharp-s1.js";
import {execute} from "../../build/local/engine/casio/adapter.mjs";

for(const [model,key] of [["pc-1245","old-basic"],["pc-1261","modern-basic"],["pc-1360k","modern-basic"]]){
    const wav=new Blob([core.encodeBasic(model,"A","10 END")]);
    assert.equal((await probe(wav,0,"sharp")).key,key);
    assert.equal((await probe(wav,0,"casio")).code,"VENDOR_MISMATCH");
}
// OLD BASIC type 02 with an extra crossing in several of its 4 kHz and
// 2 kHz bit cells. The header framing and total duration are unchanged.
const halfCycles=[8,8,17,9,8,16,16,16,16,8,8,8,8,8,17,16];
const header=Buffer.from(core.encodeBasic("pc-1245","","10 END").slice(0,44));
const leaderFrames=6000,bitFrames=96;
const pcm=Buffer.alloc(leaderFrames+bitFrames*halfCycles.length+1);
let level=0;
for(let i=0;i<leaderFrames;i++){
    if(i%6===0)level=255-level;
    pcm[i]=level;
}
level=255-level;
pcm[leaderFrames]=level;
for(const [bit,count] of halfCycles.entries()){
    const offset=leaderFrames+bit*bitFrames;
    for(let i=0;i<count;i++){
        pcm.fill(level,offset+Math.floor(i*bitFrames/count),offset+Math.floor((i+1)*bitFrames/count));
        level=255-level;
    }
    pcm[offset+bitFrames]=level;
}
header.writeUInt32LE(pcm.length+36,4);
header.writeUInt32LE(48000,24);
header.writeUInt32LE(48000,28);
header.writeUInt32LE(pcm.length,40);
assert.deepEqual(await probe(new Blob([header,pcm]),0,"sharp"),{vendor:"sharp",key:"old-basic"});

for(const format of ["SAVE","SAVE A"]){
    const job={jobId:1,api:"0.1",vendor:"casio",op:"encode",model:"PB-100",text:"10 END",name:"A",format};
    const r=await execute(job,new AbortController().signal,()=>{});
    const wav=new Blob([r.bytes]);
    assert.equal((await probe(wav,0,"casio")).key,format==="SAVE"?"save":"save-a");
    assert.equal((await probe(wav,0,"sharp")).code,"VENDOR_MISMATCH");
}
const stereo=new Blob([old(8,{stereo:true,lead:20*8000})]);
assert.equal((await probe(stereo,"auto","sharp")).key,"old-bin");
assert.equal((await probe(stereo,1,"sharp")).key,"old-bin");
assert.equal((await probe(stereo,0,"sharp")).code,"NO_SIGNAL");
assert.equal((await probe(stereo,2,"sharp")).code,"INVALID_CHANNEL");

// The entire 20-second sync tone is exempt. No read may reach the
// valid recording placed beyond three seconds of missing header.
const src=old(8),leader=Buffer.alloc(8000*20);
for(let i=0;i<leader.length;i++)leader[i]=i%2?0:255;
function recording(gap){
    const buf=Buffer.concat([src.subarray(0,44),leader,gap,src.subarray(44+16384)]);
    buf.writeUInt32LE(buf.length-8,4);
    buf.writeUInt32LE(buf.length-44,40);
    return new Blob([buf]);
}
assert.equal((await probe(recording(Buffer.alloc(0)),0,"sharp")).key,"old-bin");
const bad=recording(Buffer.alloc(8000*10,128));
const slice=bad.slice.bind(bad);
let end=0;
bad.slice=(a,b)=>{end=b;return slice(a,b)};
assert.equal((await probe(bad,0,"sharp")).code,"HEADER_NOT_RECOGNIZED");
assert(Math.abs(end-(44+leader.length+3*8000))<=1);
console.log("Header types, mismatch, stereo, long silence, long leader and three-second cutoff OK");
