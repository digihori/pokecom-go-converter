// Optional private fixtures, never copied to site/.
import fs from "node:fs";
import recordings from "../fixtures/test-recordings.cjs";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {createRequire} from "node:module";
const core=createRequire(import.meta.url)("../../build/local/engine/sharp/sharp-s1.js");
globalThis["sharp-s1"]=core;
globalThis.self=globalThis;
await import("../../build/local/sharp-worker.mjs");
let last,jobId=0,direct=false,standard=false;
self.postMessage=m=>{last=m};
const feed=core.DirectBinStream.prototype.feed;
core.DirectBinStream.prototype.feed=function(...args){direct=true;return feed.apply(this,args)};
const standardFeed=core.BinStream.prototype.feed;
core.BinStream.prototype.feed=function(...args){standard=true;return standardFeed.apply(this,args)};
for(const {name,path,model,kind,format,size,sha,start,rate} of recordings.sharpRecordings(process.argv[2])){
    const file=await fs.openAsBlob(path);
    direct=standard=false;
    await self.onmessage({data:{jobId:++jobId,op:"decode",api:"0.1",vendor:"sharp",
        model,kind,channel:"auto",file,detect:true}});
    assert.equal(last.event,"result",name+" "+JSON.stringify(last.diagnostics));
    assert.equal(direct,kind==="bin" && format==="S1");
    assert.equal(standard,kind==="bin" && format==="OLD",name);
    assert.equal(last.format,format,name);
    assert(last.models.includes(model),name);
    assert.equal(last.meta.pcm.sampleRate,rate);
    assert.equal(last.meta.size,size,name);
    if(kind==="basic"){
        assert.equal(createHash("sha256").update(last.text).digest("hex"),sha,name);
        console.log(name,format,"BASIC OK");
        continue;
    }
    assert.equal(last.meta.startAddress,start);
    assert.equal(last.meta.endAddress,start+size-1);
    assert.equal(last.bytes.byteLength,size);
    assert.equal(createHash("sha256").update(new Uint8Array(last.bytes)).digest("hex"),sha);
    if(model==="pc-1245"){
        // Independent pcwav 0.5.2 oldbin output, empty tape name.
        const bytes=last.bytes;
        await self.onmessage({data:{jobId:++jobId,op:"encode",api:"0.1",vendor:"sharp",
            model:"pc-1245",kind:"bin",name:"",startAddress:start,bytes}});
        assert.equal(last.event,"result",JSON.stringify(last.diagnostics));
        assert.equal(new DataView(last.bytes).getUint32(24,true),48000);
        const original=core.encodeBin(model,"",start,new Int8Array(bytes));
        assert.equal(createHash("sha256").update(original).digest("hex"),
            "437dd638e4a50edef03bae8ef2ff91588b10576ac12131c38ce3f0253dc0191b");
        const generated=new Blob([last.bytes]);
        await self.onmessage({data:{jobId:++jobId,op:"decode",api:"0.1",vendor:"sharp",
            model:"pc-1245",kind:"bin",file:generated,detect:true}});
        assert.equal(last.meta.startAddress,start);
        assert.equal(last.meta.endAddress,start+size-1);
        assert.deepEqual(last.bytes,bytes);
    }
    console.log(name,direct?"direct OK":"OLD stream, reference WAV and round trip OK");
}
