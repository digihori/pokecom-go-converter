import assert from "node:assert/strict";
import vm from "node:vm";
import fs from "node:fs";
import {createRequire} from "node:module";
// Run from the integration root with Node.js after node build.cjs.
// Inject the CommonJS export normally exposed by the browser UMD wrapper.
const engine=createRequire(import.meta.url)("../../build/local/engine/sharp/sharp-s1.js");
globalThis["sharp-s1"]=engine;
globalThis.self=globalThis;
await import("../../build/local/sharp-worker.mjs");
const {highRateFixture}=vm.runInNewContext(fs.readFileSync(new URL('../mobile/mobile-high.js',import.meta.url),'utf8')+'\n({highRateFixture})',{File,Blob});
const body=Int8Array.from({length:65536},(_,i)=>i*73+128);
const wav=engine.encodeBin('pc-1360k','ROM',0,body).buffer;
for(const rate of [48000,44100]){
 const file=highRateFixture(wav,rate,process.env.TEST_NOISE==="1");
 let max=0;
 const slice=file.slice.bind(file);
 file.slice=(a,b)=>{max=Math.max(max,b-a);return slice(a,b)};
 const job={jobId:rate,op:'decode',api:'0.1',vendor:'sharp',model:'pc-1360k',kind:'bin',channel:'auto',file};
 for(const cancel of [true,false]){
  let last,seen=new Set();
  self.postMessage=msg=>{
   last=msg;
   if(msg.event==='progress'){
    seen.add(msg.channel);
    if(cancel) self.onmessage({data:{...job,op:'cancel'}});
   }
  }
  await self.onmessage({data:job});
  if(cancel)assert.equal(last.event,'cancelled');
  else {
    assert.equal(last.event,'result');
    assert.deepEqual([...seen],[0,1]);
    assert.equal(last.meta.channel,1);
    assert.deepEqual(new Int8Array(last.bytes),body);
  }
 }
 assert(max<=1048576);
 console.log(rate,"cancel, retry with left then right, full BIN PASS; largest slice",max);
}
