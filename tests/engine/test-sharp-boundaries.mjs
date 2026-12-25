// Mutate signal units in generated S1 PCM, retaining a valid RIFF container.
import {fixture} from "../fixtures/sharp-signal-fixture.mjs";
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {slices} from "../../build/local/wave.mjs";
globalThis["sharp-s1"]=createRequire(import.meta.url)("../../build/local/engine/sharp/sharp-s1.js");
globalThis.self=globalThis;
await import("../../build/local/sharp-worker.mjs");
const model="pc-1360k",api=SharpConverter;
let last,jobId=0;
self.postMessage=m=>{last=m};
const {lead,body,size,start,sample,file}=fixture(api,model);
function decode(pcm,rate,mode){
    const frames=pcm.length/2;
    const d=new api.BinStream(model,rate,1,16,frames,0);
    assert.equal(d.direct,true);
    let seed=654;
    const at=x=>lead+Math.ceil(x*rate/8000);
    const cuts=[1,lead-1,lead,lead+1,at(32768)-1,at(32768),at(32768+17),
        at(start(19)),at(start(139)),at(start(139)+16),at(start(139)+17),
        frames-4097,frames-4096,frames-1,frames].filter(x=>x<=frames).sort((a,b)=>a-b);
    const even=slices(frames,2,Math.ceil(frames/17));
    let i=0;
    while(i<frames){
        let n=frames-i;
        if(mode==="single")n=1;
        if(mode==="even")n=even.next().value[1];
        if(mode==="random"){
            seed=(Math.imul(seed,1664525)+1013904223)>>>0;
            n=Math.min(n,1+seed%3999);
        }
        if(mode==="forced")n=cuts.find(x=>x>i)-i;
        d.feed(pcm.subarray(i*2,(i+n)*2),i);
        i+=n;
    }
    try {
        const r=d.finish();
        return {name:r.name,start:r.startAddress,end:r.endAddress,bytes:r.bytes};
    } catch(e){return {message:e.message,frame:d.errorFrame}}
}
const errors=[];
for(const rate of [44100,48000]){
    for(const n of [1,119,120,121,240]){
        const pcm=sample(n,rate);
        const expected={name:"ROM",start:65536-n,end:65535,bytes:body(n)};
        for(const mode of ["all","even","random","forced","single"])
            assert.deepEqual(decode(pcm,rate,mode),expected,rate+" "+n+" "+mode);
    }
    const short=sample(1,rate);
    // End after part of a stop unit, extend the carrier, or append new data.
    const end=short.length/2-4096;
    const stop=new Int16Array(short.slice().buffer);
    stop.fill(stop[end-8],end-8,end+500);
    const extra=new Int16Array(short.slice().buffer);
    const next=i=>lead+Math.ceil((start(size(1))+i)*rate/8000);
    for(let i=end;i<next(128);i++)extra[i]=Math.floor((i-lead)*8000/rate)%2?-15000:15000;
    const trailing=new Int8Array(short.length*2);
    trailing.set(short);trailing.set(short,short.length);
    for(const mode of ["all","even","random","forced","single"]){
        for(const pcm of [stop,extra])assert.deepEqual(decode(new Int8Array(pcm.buffer),rate,mode).bytes,body(1));
        assert.match(decode(trailing,rate,mode).message,/TRAILING_DATA/);
        assert.match(decode(short.slice(0,2*next(-64)),rate,mode).message,/TRUNCATED_INPUT/);
    }
    for(const frames of [262143,262144,262145,524287,524288,524289]){
        const data=new Int8Array(frames*2);
        data.set(short);
        const input=file(data,rate);
        const reads=[],slice=input.slice.bind(input);
        input.slice=(a,b)=>{if(a>=44)reads.push([a,b]);return slice(a,b)};
        await self.onmessage({data:{jobId:++jobId,api:"0.1",op:"decode",vendor:"sharp",model,kind:"bin",channel:0,file:input}});
        assert.equal(last.event,"result");
        assert.deepEqual(new Int8Array(last.bytes),body(1));
        assert.deepEqual(reads,[...slices(frames,2,262144)].map(([i,n])=>[44+2*i,44+2*(i+n)]));
    }
    const n=121;
    for(const [damage,code,index] of [[139,"CHECKSUM_MISMATCH",139],[size(n)-1,"CHECKSUM_MISMATCH",size(n)-1],
        [size(n)-3,"MISSING_TERMINATOR",size(n)-3],[size(n)-2,"MISSING_TERMINATOR",size(n)-3],["cut","TRUNCATED_INPUT",null]]){
        const pcm=sample(n,rate,damage),ref=decode(pcm,rate,"all");
        assert.match(ref.message,new RegExp(code));
        assert.equal(ref.frame,index==null?pcm.length/2:lead+Math.ceil(start(index)*rate/8000));
        for(const mode of ["even","random","forced","single"])assert.deepEqual(decode(pcm,rate,mode),ref);
        for(const channels of [1,2]){
            await self.onmessage({data:{jobId:++jobId,api:"0.1",op:"decode",vendor:"sharp",model,kind:"bin",channel:"auto",file:file(pcm,rate,channels)}});
            assert.equal(last.event,"error");
            const diag=last.diagnostics[0];
            assert.equal(diag.frameOffset,ref.frame);
            assert.equal(diag.params.sampleRate,rate);
            const expected=code==="CHECKSUM_MISMATCH"?"CHECKSUM_ERROR":code;
            if(diag.code!==expected) errors.push([rate,damage,channels,diag.code,expected]);
        }
    }
    console.log(rate,"5 lengths, 5 faults, 5 split modes, original offsets OK");
}
assert.deepEqual(errors,[]);
