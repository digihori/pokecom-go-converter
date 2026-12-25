import assert from "node:assert/strict";
import {createRequire} from "node:module";
import models from "../fixtures/sharp-basic-models.cjs";

globalThis["sharp-s1"]=createRequire(import.meta.url)("../../build/local/engine/sharp/sharp-s1.js");
globalThis.self=globalThis;
await import("../../build/local/sharp-worker.mjs");
let last, jobId=0, passes=0, rejects=0;
self.postMessage=m=>{last=m};
const name="BASIC01";
async function run(model,op,args={},expected="result",diagnostic){
    last=null;
    await self.onmessage({data:{model,jobId:++jobId,api:"0.1",vendor:"sharp",kind:"basic",op,name,...args}});
    assert.equal(last?.event,expected,model+" "+op+" "+JSON.stringify(last?.diagnostics));
    if(expected==="error"){
        const code=op==="encode"?(args.name?"INVALID_NAME":"BASIC_COMPILE_ERROR"):
            diagnostic;
        if(code) assert.equal(last.diagnostics[0].code,code);
        else assert(["SIGNAL_DECODE","TRANSFER_DECODE"].includes(last.diagnostics[0].code));
        rejects++;
    }
    return last;
}
const caps=(await run(models[0].model,"capabilities")).capabilities.filter(c=>c.kind==="basic");
assert.deepEqual(caps.map(c=>c.model).sort(),models.map(c=>c.model).sort());
for(const {model,format,script} of models){
    const old=format==="OLD", s2=format==="S2";
    const cap=caps.find(c=>c.model===model);
    assert.equal(cap.format,format);
    assert.deepEqual(cap.directions,["encode","decode"]);
    async function round(text){
        const encoded=await run(model,"encode",{text});
        assert.equal(encoded.format,format);
        const file=new File([encoded.bytes],"sample.wav");
        const r=await run(model,"decode",{file});
        assert.equal(r.format,format);
        assert.equal(r.meta.name,name);
        assert.equal(r.meta.pcm.sampleRate,48000);
        assert.equal(r.meta.pcm.bits,8);
        assert.equal(r.meta.pcm.channels,1);
        assert.deepEqual((await run(model,"encode",{text:r.text})).bytes,encoded.bytes,model+" WAV");
        passes++;
        return {...r,file};
    }
    const flow=await round("10 FOR I=1 TO 3\r\n20 PRINT I\r\n30 NEXT I\r\n40 GOSUB 100\r\n50 END\r\n100 RETURN");
    assert.equal(flow.text.replace(/[ :\n]/g,""),"10FORI=1TO320PRINTI30NEXTI40GOSUB10050END100RETURN");
    const analysis=await run(model,"analyze",{file:flow.file});
    assert.deepEqual(analysis.meta,flow.meta);
    assert.deepEqual(analysis.candidates,[format]);
    for(const op of [">=","<=","<>",">","<","="]){
        const expr="A"+op+"B";
        const r=await round('10 IF '+expr+' THEN PRINT "'+expr+'"\n20 REM '+expr);
        assert.equal(r.text.split(expr).length,4,model+" "+expr+" "+r.text);
    }
    const symbols=old?"\\PI\\SQR\\EX\\BX":"\\PI\\SQR\\INS\\BX";
    const sym=await round('10 PRINT "'+symbols+'A¥"\n20 REM PRINT '+symbols+'Z');
    assert(sym.text.includes(symbols+"A¥") && sym.text.includes("REM PRINT "+symbols+"Z"));
    const latin=await round('10 PRINT "ABCabc"\n999 END');
    assert(latin.text.includes(old?"ABCABC":"ABCabc"));
    const long=await round(Array.from({length:24},(_,i)=>(i+1)*10+' PRINT "LINE'+(i+1)+'"').join("\n"));
    assert(long.meta.size>242 && long.text.includes('"LINE24"'));
    const kana='10 PRINT "ｱｲｳ"', kanji='10 ON A GOSUB 0,65535:IF A=1 THEN 100\n100 PRINT "日本語ｱ"';
    if(script) assert((await round(kana)).text.includes("ｱｲｳ"));
    else await run(model,"encode",{text:kana},"error");
    if(s2) assert((await round(kanji)).text.includes("日本語ｱ"));
    else await run(model,"encode",{text:'10 PRINT "日本語"'},"error");
    if(old) await run(model,"encode",{text:"1000 END"},"error");
    else assert((await round("1000 END")).text.includes("1000"));
    await run(model,"encode",{text:'10 PRINT "😀"'},"error");
    await run(model,"encode",{name:"TOOLONG8",text:"10 END"},"error");
    await run(model,"decode",{file:flow.file.slice(0,-1)},"error","TRUNCATED_INPUT");
    await run(format==="S1"?"pc-1360":"pc-1350","decode",{file:flow.file},"error");
    console.log(model,format,script??"latin","PASS");
}


// A matching tape format alone cannot identify the original machine.
const matrix=[];
const group=model=>["pc-1260","pc-1261","pc-1401","pc-1402"].includes(model);
for(const {model:from,format} of models){
    const text='10 CHAIN "T"\n20 PRINT "'+(format==="OLD"?"\\EX":"\\INS")+'\\BX"';
    const source=await run(from,"encode",{text});
    const file=new File([source.bytes],"model.wav");
    const original=await run(from,"decode",{file});
    const probe=await run(from,"analyze",{file,detect:true});
    assert.equal(probe.format,format);
    assert.equal(probe.text,undefined);
    assert.equal(probe.interpretations,undefined);
    const detected=await run(from,"decode",{file,detect:true});
    assert.deepEqual(probe.models,detected.models);
    assert.equal(detected.model,from);
    assert.equal(detected.text,original.text);
    for(const {model:to,format:target} of models){
        await self.onmessage({data:{jobId:++jobId,model:to,api:"0.1",vendor:"sharp",kind:"basic",op:"decode",file}});
        const result=last;
        assert.equal(probe.models.includes(to),result.event==="result",from+" -> "+to+" candidates");
        if(result.event==="result") assert.equal(detected.interpretations.find(t=>t.model===to).text,result.text);
        if(target!==format) assert.equal(result.event,"error",from+" -> "+to);
        let status="rejected";
        if(result.event==="result"){
            await self.onmessage({data:{jobId:++jobId,model:to,api:"0.1",vendor:"sharp",kind:"basic",op:"encode",name:result.meta.name,text:result.text}});
            status=last.event!=="result"?"encode-error":
                !Buffer.from(last.bytes).equals(Buffer.from(source.bytes))?"different-wave":
                result.text!==original.text?"different-text":"same";
        }
        const compatible=format===target && group(from)===group(to);
        assert.equal(status,compatible?"same":"rejected",from+" -> "+to);
        matrix.push({from,to,status,code:result.diagnostics[0]?.code??""});
    }
}
console.log("Model pairs",Object.fromEntries(Object.entries(Object.groupBy(matrix,r=>r.status)).map(([k,v])=>[k,v.length])));
if(process.env.MATRIX_CSV) (await import("node:fs")).writeFileSync(process.env.MATRIX_CSV,
    "from,to,status,code\n"+matrix.map(r=>[r.from,r.to,r.status,r.code].join(",")).join("\n")+"\n");
// Isolate CHAIN from the differing special-symbol codes in the matrix.
const literal=await run("pc-1261","encode",{text:'10 CHAIN "T"'});
await run("pc-1350","decode",{file:new File([literal.bytes],"literal.wav")},"error","BASIC_ROUND_TRIP_MISMATCH");
console.log({passes,rejects});
