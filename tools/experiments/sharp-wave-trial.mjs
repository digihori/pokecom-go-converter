// Run after node build.cjs. Only synthetic cassette data is written to build/.
import fs from "node:fs";
import assert from "node:assert/strict";
import {probe} from "../../site/prefix.mjs";
import core from "../../build/local/engine/sharp/sharp-s1.js";

const out="build/sharp-wave-trial/";
fs.mkdirSync(out,{recursive:true});
// Historical 24 kHz browser-only reference, retained for A/B measurements.
function playback(src){
    const wav=Buffer.alloc(44+3*(src.length-44));
    wav.set(src.subarray(0,44));
    wav.writeUInt32LE(wav.length-8,4);
    wav.writeUInt32LE(24000,24);
    wav.writeUInt32LE(24000,28);
    wav.writeUInt32LE(wav.length-44,40);
    for(let i=44,j=44;i<src.length;i++,j+=3)wav.fill(src[i],j,j+3);
    return wav;
}
globalThis["sharp-s1"]=core;
globalThis.self=globalThis;
await import("../../build/local/sharp-worker.mjs");
let last,jobId=0;
self.postMessage=m=>{last=m};

// Each high/low pair is one full carrier cycle. Keep the original zero
// crossings and sample at frame centres to avoid ambiguous zero signs.
function render(wav,sine){
    assert.equal(wav.readUInt32LE(24),8000);
    assert.equal(wav.readUInt16LE(34),8);
    assert.equal(wav.readUInt32LE(40),wav.length-44);
    const data=Buffer.alloc(44+(wav.length-44)*12);
    wav.copy(data,0,0,44);
    for(const [i,n] of [[4,data.length-8],[24,48000],[28,96000],[40,data.length-44]])data.writeUInt32LE(n,i);
    data.writeUInt16LE(2,32);
    data.writeUInt16LE(16,34);
    let pos=44;
    for(let i=44;i<wav.length;){
        const width=wav[i+1]===255?2:1;
        for(let j=0;j<width;j++){
            assert.equal(wav[i+j],255);
            assert.equal(wav[i+width+j],0);
        }
        const period=12*width;
        for(let j=0;j<period;j++){
            const level=sine?Math.sin(2*Math.PI*(j+0.5)/period):(j<period/2?1:-1);
            data.writeInt16LE(Math.round(0.8*32767*level),pos);
            pos+=2;
        }
        i+=width*2;
    }
    assert.equal(pos,data.length);
    return data;
}

const name="TEST25",text='10 PRINT "HELLO"\n20 END';
const body=Int8Array.from({length:256},(_,i)=>i);
const rows=["model,kind,format,variant,bytes,duration_s,probe,decode"];
const caps=SharpConverter.capabilities();
for(const {model,kind,format} of caps){
    const original=Buffer.from(kind==="basic"?core.encodeBasic(model,name,text):core.encodeBin(model,name,0x8000,body));
    const versions={
        "saved-8k":original,
        "player-24k":playback(original),
        "square-48k":render(original,false),
        "sine-48k":render(original,true)
    };
    let baseline;
    for(const [variant,bytes] of Object.entries(versions)){
        const filename=[model,kind,variant].join("-")+".wav";
        const file=new File([bytes],filename);
        const header=await probe(file,"auto","sharp");
        await self.onmessage({data:{api:"0.1",vendor:"sharp",model,kind,jobId:++jobId,op:"decode",channel:"auto",file}});
        const duration=(bytes.length-44)/bytes.readUInt32LE(28);
        assert.equal(duration,(original.length-44)/8000);
        let result=last.diagnostics?.[0]?.code||last.event;
        if(last.event==="result"){
            assert.equal(last.meta.name,name);
            assert.equal(last.format,format);
            if(kind==="basic"){
                if(variant==="saved-8k")baseline=last.text;
                assert.equal(last.text,baseline);
                assert.deepEqual(Buffer.from(core.encodeBasic(model,name,last.text)),original);
            }
            else {
                assert.deepEqual(new Int8Array(last.bytes),body);
                assert.equal(last.meta.startAddress,0x8000);
                assert.equal(last.meta.endAddress,0x80ff);
            }
            result="OK";
        }
        const expected=(format==="OLD"?"old":"modern")+"-"+kind;
        const check=header.key===expected?"OK":header.code||header.key;
        rows.push([model,kind,format,variant,bytes.length,duration,check,result].join(","));
        if(result!=="OK"||check!=="OK")console.log(rows.at(-1));
        if(kind==="basic" || ["pc-1245","pc-1401","pc-1360k"].includes(model))fs.writeFileSync(out+filename,bytes);
    }
}
fs.writeFileSync(out+"results.csv",rows.join("\n")+"\n");
console.log(rows.length-1,"cases");
if(rows.slice(1).some(row=>!row.endsWith(",OK,OK")))process.exitCode=1;
