const vm = require("node:vm");
const fs = require("node:fs");
const assert = require("node:assert/strict");
let last;
class Worker {
    constructor(){ last=this; this.sent=[] }
    postMessage(msg){ this.sent.push(msg) }
    terminate(){ this.stopped=true }
    reply(fields){
        this.onmessage({data:{...this.sent[0],event:"result",...fields}});
    }
}
const ctx=vm.createContext({Worker,language:"ja",tr:(ja,en)=>ctx.language==="ja"?ja:en});
for (const file of ["versions.js","client.js","diagnostics.js"])
    vm.runInContext(fs.readFileSync("build/local/"+file,"utf8"),ctx);
for (const vendor of ["casio","sharp"]) {
    const spec=vm.runInContext("engines."+vendor,ctx);
    const events=[];
    const start=()=>ctx.requestJob(vendor,{op:"decode"},m=>events.push(m));
    start();
    last.reply({...spec,version:"old"});
    assert.equal(last.sent.length,1);
    assert.equal(events.pop().diagnostics[0].code,"API_MISMATCH");
    const job=start();
    last.reply(spec);
    assert.equal(last.sent[1].op,"decode");
    assert.notEqual(last.sent[0].jobId,last.sent[1].jobId);
    last.reply(spec); // delayed version reply
    last.reply({jobId:"stale"});
    assert.equal(events.length,0);
    job.cancel();
    assert.equal(last.sent[2].op,"cancel");
    assert.equal(last.sent[2].jobId,last.sent[1].jobId);
    assert(last.stopped);
    last.reply({text:"late"});
    assert.deepEqual(events.map(e=>e.event),["cancelled"]);
}
console.log("Version gate, cancellation and stale replies OK");
for(const [code,text] of [["CHECKSUM_ERROR","検査値"],["MISSING_TERMINATOR","終端記号"],["TRUNCATED_INPUT","途中"]]){
    const message=ctx.diagnostic({diagnostics:[{code,frameOffset:72000,params:{sampleRate:48000}}]});
    assert(message.includes(text) && message.includes("フレーム 72000") && message.includes("1.500 秒"));
}
for(const lang of ["ja","en"]){
    ctx.language=lang;
    const render=(code,params={})=>ctx.diagnostic({diagnostics:[{code,params}]});
    for(const code of vm.runInContext("Object.keys(diagnosticMessages)",ctx)){
        const output=render(code);
        assert(output.includes(code));
        assert.equal(/[ぁ-龯]/.test(output),lang==="ja",output);
    }
    for(const detail of vm.runInContext("[...pbSyntax.keys(),...pbInput.keys()]",ctx)){
        const output=ctx.pbDetail("P1 100  "+detail);
        assert(output.startsWith("P1 · BASIC 100"));
        assert.equal(/[ぁ-龯]/.test(output),lang==="ja",output);
        assert(!/Check the input and selected model|入力と対象機種を確認/.test(output));
    }
    assert.match(render("VALIDATION_ERROR",{detail:"容量を 16 ステップ超過しています。"}),lang==="ja"?/16 ステップ/:/16 steps/);
    assert.match(render("INVALID_INPUT",{detail:"2行目: バンク P3 が重複しています。"}),lang==="ja"?/2行目.*P3/:/line 2.*P3/);
    const levels=ctx.levelReport([{peak:1/128,rails:0},{peak:1,rails:4}]).join("\n");
    assert.match(levels,lang==="ja"?/ピークが低め/:/Low peak/);
    assert.match(levels,lang==="ja"?/音割れの可能性/:/possible clipping/);
    assert.match(render("TRANSFER_DECODE",{cause:"CHECKSUM_ERROR"}),lang==="ja"?/検査値/:/Checksum mismatch/);
}
console.log("Bilingual code, legacy message, capacity, duplicate bank and peak diagnostics OK");

// The reported time and frame offset must not decide which vendor wins.
vm.runInContext(fs.readFileSync("build/local/detection.js","utf8"),ctx);
const pb={event:"error",vendor:"casio",route:"CASIO",diagnostics:[
    {code:"INVALID_FRAME",frameOffset:398923,blockIndex:0,params:{sampleRate:44100}}]};
const bin={event:"error",vendor:"sharp",route:"SHARP S1 BIN",diagnostics:[
    {code:"SYNCHRONIZATION_LOST",frameOffset:17487598,params:{sampleRate:44100}}]};
const verified={...bin,diagnostics:[{code:"TRANSFER_DECODE",params:{cause:"CHECKSUM_ERROR",sampleRate:44100},frameOffset:44100}]};
ctx.language="en";
for(const failures of [[pb,bin],[bin,pb],[verified,{...verified,route:"SHARP OLD BIN"}]]){
    const error=ctx.detectionFailure(failures);
    assert(error.undetected);
    assert.equal(error.failures.length,2);
    assert(ctx.needsLevels(error));
    assert.doesNotMatch(ctx.failureReport(error),/CASIO|SHARP|frame|CHECKSUM/);
}
for(const failures of [[pb,verified],[verified,pb]]){
    const error=ctx.detectionFailure(failures);
    assert.match(ctx.failureReport(error),/SHARP S1 BIN\n1\.000 s · frame 44100 · Checksum mismatch/);
}
assert.match(ctx.failureReport(ctx.detectionFailure([{...pb,format:"PUT"},bin])),/CASIO PUT/);
console.log("Ambiguous signal, conflicting routes, checksum and PUT diagnostics OK");
