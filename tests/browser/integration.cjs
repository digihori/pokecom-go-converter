const assert = require("node:assert/strict");
const fs = require("node:fs");
module.exports = async function integration(page) {
    const el = id => page.locator("#"+id);
    const select = (id,value) => el(id).selectOption(value);
    async function download(id) {
        const rename=id==="saveResult" && await el("saveResult").evaluate(e=>e.textContent.includes("BAS"));
        const d=await require("./test-save.cjs").save(page,id,...(rename?["復元","復元.bas"]:id==="saveResult"?[undefined,undefined,"bin"]:[]));
        return fs.readFileSync(await d.path());
    }
    async function roundtrip() {
        await page.waitForSelector("#download[href]");
        const wav=await download("download");
        const name=await el("name").inputValue(),kind=await el("kind").inputValue();
        const model=await el("model").inputValue();
        assert.equal(wav.toString("ascii",0,4),"RIFF");
        await el("readWav").check();
        await select("decodeVendor",await el("vendor").inputValue());
        let recording=wav;
        if (["pc-1245","pc-1401","pc-1360k"].includes(await el("model").inputValue()) &&
            await el("kind").inputValue()==="basic") {
            // Force the regular offline UI past the former whole-file limit.
            assert.equal(wav.toString("ascii",36,40),"data");
            const lead=8388608+138;
            recording=Buffer.concat([wav.subarray(0,44),Buffer.alloc(lead,128),wav.subarray(44)]);
            recording.writeUInt32LE(recording.length-8,4);
            recording.writeUInt32LE(wav.readUInt32LE(40)+lead,40);
        }
        await el("recording").setInputFiles({name:"test.wav",mimeType:"audio/wav",buffer:recording});
        await el("decode").click();
        await page.waitForFunction(()=>document.querySelector("#cancel").disabled);
        assert(await el("recovered").isVisible(), await el("report").innerText());
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        const recovered=await download("saveResult");
        await el("makeWav").check();
        assert.equal(await el("model").inputValue(),model);
        assert.equal(await el("kind").inputValue(),kind);
        if(kind==="bin"){
            await el("binaryFile").setInputFiles({name:name+".bin",mimeType:"application/octet-stream",buffer:recovered});
            await el("binaryPreview").waitFor();
        }else{
            await el("file").setInputFiles({name:name+".bas",mimeType:"text/plain",buffer:recovered});
            await page.waitForFunction(text=>document.querySelector("#source").value===text,recovered.toString().replace(/\r\n/g,"\n"));
        }
        await page.waitForSelector("#download[href]");
        assert.deepEqual(await download("download"),wav);
        return recovered;
    }
    assert.match((await roundtrip()).toString(),/10\s*END/);
    await el("source").fill("[P0]\n10 X=1\n[P1]\n10 END");
    await el("all").check({force:true});
    const banks=(await roundtrip()).toString();
    assert.match(banks,/\[P0\][\s\S]+\[P1\][\s\S]+\[P9\]/);
    console.log("PB SAVE / SAVE A OK");
    await select("vendor","sharp");
    await el("sample").click();
    for (const {model,sample} of require("../fixtures/sharp-basic-models.cjs")) {
        await select("model",model);
        const text=model.slice(3).toUpperCase()+sample;
        await el("source").fill('10 PRINT "' + text + '"\n20 END');
        assert((await roundtrip()).toString().includes(text),model);
        console.log(model,"BAS and regenerated WAV OK");
    }
    await select("kind","bin");
    await select("model","pc-1245");
    const old=Buffer.from(Array.from({length:1024},(_,i)=>i&255));
    await el("binaryFile").setInputFiles({name:"TEST1234.bin",mimeType:"application/octet-stream",buffer:old});
    await page.waitForSelector("#download[href]");
    await el("address").fill("C200");
    assert.equal(await el("name").inputValue(),"TEST123");
    assert.deepEqual(await roundtrip(),old);
    assert.equal(await el("address").inputValue(),"C200");
    assert.equal(await el("name").inputValue(),"TEST123");
    console.log("PC-1245 OLD BIN upload, download, recovery and regeneration OK");
    await select("model","pc-1360k");
    const bin=Buffer.from(Array.from({length:256},(_,i)=>i));
    await el("binaryFile").setInputFiles({name:"ROM.bin",mimeType:"application/octet-stream",buffer:bin});
    await el("address").fill("FF01");
    await el("error").filter({hasText:"16ビット"}).waitFor();
    await select("language","en");
    assert.match(await el("error").innerText(),/16-bit/);
    assert.equal(await el("binaryFileName").innerText(),"ROM.bin");
    await select("language","ja");
    await el("address").fill("FF00");
    await el("binaryPreview").filter({hasText:"FF00"}).waitFor();
    await select("model","pc-1401");
    await select("model","pc-1360k");
    assert.equal(await el("binaryFileName").innerText(),"ROM.bin");
    assert.equal(await el("address").inputValue(),"FF00");
    assert.deepEqual(await roundtrip(),bin);
    await el("readWav").check();
    await page.evaluate(()=>{document.querySelector("#decode").click();document.querySelector("#cancel").click()});
    assert.match(await el("report").innerText(),/中止/);
    await el("decode").click();
    await el("recovered").waitFor();
    // Silent left track must not hide a checksum fault on the right.
    const {fixture}=await import("../fixtures/sharp-signal-fixture.mjs");
    const signal=fixture(require("../../build/local/engine/sharp/sharp-s1.js"),"pc-1360k");
    const damaged=signal.file(signal.sample(121,48000,139),48000,2);
    await select("track","auto");
    await el("recording").setInputFiles({name:"checksum.wav",mimeType:"audio/wav",buffer:Buffer.from(await damaged.arrayBuffer())});
    await el("decode").click();
    const frame=signal.lead+6*signal.start(139);
    await el("report").filter({hasText:"CHECKSUM_ERROR"}).waitFor();
    const diagnostic=await el("report").innerText();
    assert(diagnostic.includes("SHARP S1 BIN") && !diagnostic.includes("CASIO"),diagnostic);
    assert(diagnostic.includes("検査値") && diagnostic.includes("フレーム "+frame) && diagnostic.includes((frame/48000).toFixed(3)+" 秒"),diagnostic);
    assert(!await el("recovered").isVisible());
    await select("language","en");
    assert.match(await el("report").innerText(),/Checksum mismatch/);
    await select("language","auto");
    console.log("SHARP stereo checksum position and time OK");
    await select("decodeVendor","casio");
    assert(!await el("recovered").isVisible());
    await el("makeWav").check();
    await select("vendor","casio");
    await el("source").fill(banks);
    await select("model","PB-110");
    await page.waitForSelector("#download[href]");
    await el("source").fill("10 END");
    await el("all").uncheck({force:true});
    assert.match((await roundtrip()).toString(),/10\s*END/);
    await el("source").fill(banks);
    await el("all").check({force:true});
    assert.equal((await roundtrip()).toString(),banks);
    console.log("PB-110 SAVE / SAVE A OK");
    const recordings=require("../fixtures/test-recordings.cjs");
    const casio=recordings.casioRecordings(undefined,true);
    if (casio.length) {
        await el("readWav").check();
        await el("autoDetect").uncheck();
        for (const model of ["PB-100","PB-110"]) {
            await select("decodeModel",model);
            for (const {name:file,path,sha:hash} of casio) {
                await el("recording").setInputFiles(path);
                await page.evaluate(()=>{
                    document.querySelector("#decode").click();
                    document.querySelector("#cancel").click();
                });
                assert.match(await el("report").innerText(),/中止/);
                await el("decode").click();
                await el("recovered").waitFor();
                const text=await el("preview").textContent();
                assert.equal(require("node:crypto").createHash("sha256").update(text).digest("hex"),hash);
                assert.equal((await download("saveResult")).toString(),text);
                console.log(model,file,"C1 preview and BAS OK");
            }
        }
    }
    const sharp=recordings.sharpRecordings(undefined,true);
    if(sharp.length){
        await el("readWav").check();
        await el("autoDetect").check();
        for(const {name,path,model,kind,format,sha} of sharp){
            await select("decodeVendor","sharp");
            await el("recording").setInputFiles(path);
            await el("decode").click();
            await page.waitForFunction(()=>document.getElementById("cancel").disabled,null,{timeout:60000});
            assert(await el("recovered").isVisible(),name+" "+await el("report").innerText());
            assert((await el("detected").innerText()).includes("SHARP "+format+" "+kind.toUpperCase()),name);
            await select("candidateModel",model);
            assert.equal(require("node:crypto").createHash("sha256").update(await download("saveResult")).digest("hex"),sha,name);
            console.log(name,"offline detection and download OK");
        }
    }
    console.log("SHARP OLD/S1/S2 BASIC, BIN, cancellation, file import and downloads OK");
};
