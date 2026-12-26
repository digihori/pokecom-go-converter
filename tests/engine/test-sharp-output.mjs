import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {probe} from "../../build/local/prefix.mjs";
import core from "../../build/local/engine/sharp/sharp-s1.js";
globalThis["sharp-s1"]=core;
globalThis.self=globalThis;
await import("../../build/local/sharp-worker.mjs");
let last,jobId=0;
self.postMessage=m=>last=m;
async function run(op,fields={}){
    await self.onmessage({data:{api:"0.1",vendor:"sharp",jobId:++jobId,op,...fields}});
    assert.equal(last.event,"result",JSON.stringify(last.diagnostics));
    return last;
}
// 48 kHz / 8-bit WAV files loaded on the OLD, S1 and S2 machines.
const reference={
    "pc-1245":"ee69f4d416494a72869adeaaa88e306ed6ae0076356bfb2b05a932aaeb1017db",
    "pc-1401":"ba6b2bd43484e3db05916021d765bfedcc16a07e59541a716d98b27bc1de7dd7",
    "pc-1360k":"1169715436a721feca8442b1325035ea981420cc14de9515d885313c3383f408"
};
const text=`10 PRINT "SUM 1 TO 10"
20 A=0
30 FOR I=1 TO 10
40 A=A+I
50 NEXT I
60 PRINT "SUM=";A
70 IF A<>55 THEN 90
80 PRINT "OK"
90 PRINT "END"
100 END`;
const caps=(await run("capabilities")).capabilities;
assert.equal(caps.length,28);
const data=Uint8Array.from({length:257},(_,i)=>i);
for(const {model,kind,format,pcm,inputPcm} of caps){
    assert.deepEqual(pcm.sampleRates,[48000]);
    assert(inputPcm.sampleRates.includes(8000));
    const name="TEST25",startAddress=0x8000;
    const job={model,kind,format,name};
    const encoded=await run("encode",{...job,...(kind==="basic"?{text}:{startAddress,bytes:data.buffer})});
    const wav=Buffer.from(encoded.bytes);
    if(kind==="basic" && reference[model]){
        assert.equal(createHash("sha256").update(wav).digest("hex"),reference[model]);
        console.log(model,format,"hardware sample matched");
    }
    assert.equal(wav.readUInt32LE(4),wav.length-8);
    assert.equal(wav.readUInt32LE(40),wav.length-44);
    assert.equal(wav.readUInt16LE(20),1);
    assert.equal(wav.readUInt16LE(22),1);
    assert.equal(wav.readUInt32LE(24),48000);
    assert.equal(wav.readUInt32LE(28),48000);
    assert.equal(wav.readUInt16LE(34),8);
    const file=new File([wav],"test.wav");
    assert.equal((await probe(file,"auto","sharp")).key,(format==="OLD"?"old":"modern")+"-"+kind);
    const decoded=await run("decode",{...job,file,channel:"auto"});
    assert.equal(decoded.meta.name,name);
    // Adding even two silent frames used to make a complete S1/S2 tape
    // appear truncated. Exercise every possible phase, including RIFF pad.
    if(reference[model])for(let lead=1;lead<=6;lead++){
        const shifted=Buffer.concat([wav.subarray(0,44),Buffer.alloc(lead,128),wav.subarray(44),Buffer.alloc(lead%2)]);
        shifted.writeUInt32LE(shifted.length-8,4);
        shifted.writeUInt32LE(wav.length-44+lead,40);
        const restored=await run("decode",{...job,file:new Blob([shifted]),channel:"auto",detect:true});
        assert.equal(restored.meta.pcm.totalFrames,wav.length-44+lead);
        assert.equal(restored.meta.name,name);
        if(kind==="basic")assert.equal(restored.text,decoded.text);
        else assert.deepEqual(restored.bytes,decoded.bytes);
    }
    if(kind==="bin"){
        assert.equal(decoded.meta.startAddress,startAddress);
        assert.deepEqual(new Uint8Array(decoded.bytes),data);
    }else{
        assert.deepEqual((await run("encode",{...job,text:decoded.text})).bytes,encoded.bytes);
    }
}

// A tape can keep long stops in the header and use one stop bit per
// nibble in the body. Remove only redundant stop bits from a valid tape.
function shortS1Body(bytes,headerBytes){
    const wav=Buffer.from(bytes);
    const bitFrames=96;
    const frameLength=16*bitFrames;
    const bodyStart=44+32768*6+headerBytes*frameLength;
    assert.equal((wav.length-bodyStart)%frameLength,0);
    const parts=[wav.subarray(0,bodyStart)];
    for(let at=bodyStart;at<wav.length;at+=frameLength)
        parts.push(wav.subarray(at,at+12*bitFrames));
    parts.push(Buffer.alloc(4*bitFrames,128));
    const result=Buffer.concat(parts);
    result.writeUInt32LE(result.length-8,4);
    result.writeUInt32LE(result.length-44,40);
    return new Blob([result]);
}
for(const model of ["pc-1401","pc-1450"]){
    const job={model,kind:"basic",format:"S1",name:"TEST"};
    const encoded=await run("encode",{...job,text:"10 PRINT STR$ PEEK&4000\n20 END"});
    const file=shortS1Body(encoded.bytes,10);
    assert.equal((await probe(file,"auto","sharp")).key,"modern-basic");
    const decoded=await run("decode",{...job,file,detect:true});
    assert.match(decoded.text,/STR\$ PEEK/);
    assert.deepEqual((await run("encode",{...job,text:decoded.text})).bytes,encoded.bytes);
}
const binJob={model:"pc-1401",kind:"bin",format:"S1",name:"TEST",startAddress:0x4000};
const bin=await run("encode",{...binJob,bytes:data.buffer});
const shortBin=shortS1Body(bin.bytes,19);
assert.equal((await probe(shortBin,"auto","sharp")).key,"modern-bin");
const recoveredBin=await run("decode",{...binJob,file:shortBin,detect:true});
assert.equal(recoveredBin.meta.startAddress,binJob.startAddress);
assert.deepEqual(new Uint8Array(recoveredBin.bytes),data);
console.log("48 kHz output, detection and round trip passed for all 28 SHARP profiles");
