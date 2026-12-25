const assert=require("node:assert/strict");
const fs=require("node:fs");
const {save}=require("./test-save.cjs");

module.exports=async function testMachineImport(page){
    const el=id=>page.locator("#"+id);
    const upload=(name,text)=>el("binaryFile").setInputFiles({name,mimeType:"text/plain",buffer:Buffer.from(text)});
    const intel=":04C200000102030430\n:00000001FF";
    await el("makeWav").check();
    await el("vendor").selectOption("sharp");
    await el("model").selectOption("pc-1245");
    await el("kind").selectOption("bin");
    await el("help").click();
    assert(await page.locator("#guide-bin code").isVisible());
    await page.locator("#guide .dialogTop button").click();
    await el("address").fill("8000");
    for(const [name,text] of [["OLD.dmp","C202 03 04\nC200:0102"],["ROM1234.HEX",intel]]){
        if(name==="ROM1234.HEX"){
            await el("model").selectOption("pc-1401");
            await page.evaluate(({name,text})=>{
                const transfer=new DataTransfer();
                transfer.items.add(new File([text],name));
                document.dispatchEvent(new DragEvent("drop",{dataTransfer:transfer}));
            },{name,text});
        }else await upload(name,text);
        await el("binaryPreview").filter({hasText:"C200  01 02 03 04"}).waitFor();
        assert.equal(await el("address").inputValue(),"C200");
        assert.equal(await el("name").inputValue(),name.split(".")[0]);
        assert.equal(await el("name").evaluate(input=>input.maxLength),7);
        await page.waitForSelector("#download[href]");
        const wav=await save(page,"download");
        await el("readWav").check();
        await el("decodeVendor").selectOption("sharp");
        await el("autoDetect").check();
        await el("recording").setInputFiles(await wav.path());
        await el("decode").click();
        await page.waitForFunction(()=>document.querySelector("#cancel").disabled);
        assert(await el("recovered").isVisible(),await el("report").innerText());
        assert.match(await el("report").innerText(),/C200.*C203/);
        const dumps=[];
        for(const format of ["dmp","hex"]){
            const file=await save(page,"saveResult","再入力","再入力."+format,format);
            const text=fs.readFileSync(await file.path(),"utf8");
            assert.equal(text,"C200  01 02 03 04\n");
            dumps.push([file.suggestedFilename(),text]);
        }
        const bin=await save(page,"saveResult",undefined,undefined,"bin");
        assert.deepEqual(fs.readFileSync(await bin.path()),Buffer.from([1,2,3,4]));
        await el("makeWav").check();
        for(const [filename,content] of dumps){
            await el("address").fill("8000");
            await upload(filename,content);
            await el("binaryPreview").filter({hasText:"C200  01 02 03 04"}).waitFor();
            assert.equal(await el("address").inputValue(),"C200");
        }
    }
    await upload("gap.hex","0003 04\n0000 0102");
    await el("binaryPreview").filter({hasText:"0000  01 02 00 04"}).waitFor();
    assert.match(await el("binaryInfo").innerText(),/空き 1 バイト/);
    await el("address").fill("8000");
    await el("binaryPreview").filter({hasText:"8000  01 02 00 04"}).waitFor();
    await upload("bad.ihx",";bad\n"+intel.replace("0430","0431"));
    await el("error").filter({hasText:/2行目.*チェックサム/}).waitFor();
    assert(await el("binaryPreview").isHidden());
    assert.equal(await el("download").getAttribute("href"),null);
    await el("language").selectOption("en");
    assert.match(await el("error").innerText(),/Line 2.*checksum mismatch/);
    await upload("ok.ihx",intel);
    await el("binaryPreview").filter({hasText:"C200  01 02 03 04"}).waitFor();
    await page.waitForSelector("#download[href]");
    console.log("DMP and Intel HEX offline WAV round trips, drag/drop, gap filling, relocation and bilingual errors OK");
};
