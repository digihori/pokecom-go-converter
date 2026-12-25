const assert=require("node:assert/strict");
const fs=require("node:fs");

async function save(page,id,name,expected,format){
    await page.locator("#"+id).click();
    const field=page.locator("#saveName");
    await field.waitFor();
    const menu=page.locator("#saveFormat");
    if(await menu.isVisible()){
        assert.equal(await menu.inputValue(),"dmp");
        assert.equal(await page.locator("#saveExtension").innerText(),".dmp");
        if(format)await menu.selectOption(format);
    }else assert(!format);
    const suffix=await page.locator("#saveExtension").innerText();
    assert.match(suffix,/^\.(wav|bas|bin|dmp|hex)$/);
    if(name!==undefined)await field.fill(name);
    const fileName=expected??(await field.inputValue())+suffix;
    const [file]=await Promise.all([page.waitForEvent("download"),page.locator("#confirmSave").click()]);
    assert.equal(file.suggestedFilename(),fileName);
    assert(!await page.locator("#saveDialog").isVisible());
    return file;
}

async function checkNames(page){
    const el=id=>page.locator("#"+id);
    const tape=await el("name").inputValue();
    const wav=await el("download").getAttribute("href");
    const source=await el("source").inputValue();
    let count=0;
    const increment=()=>count++;
    page.on("download",increment);
    await el("export").click();
    assert.equal(await el("saveName").inputValue(),tape);
    for(const invalid of ["  ",".bas","bad/name","x".repeat(252)]){
        await el("saveName").fill(invalid);
        await el("saveName").press("Enter");
        assert(await el("saveError").innerText());
    }
    await el("cancelSave").click();
    await el("download").click();
    await page.keyboard.press("Escape");
    assert.equal(count,0);
    page.off("download",increment);
    const bas=await save(page,"export","原稿 01.BAS","原稿 01.bas");
    assert.equal(fs.readFileSync(await bas.path(),"utf8"),source);
    const original=await save(page,"download");
    const renamed=await save(page,"download","テスト 1.2","テスト 1.2.wav");
    assert.deepEqual(fs.readFileSync(await original.path()),fs.readFileSync(await renamed.path()));
    assert.equal(await el("download").getAttribute("href"),wav);
    assert.equal(await el("name").inputValue(),tape);
    console.log("Custom BAS/WAV names, fixed extensions, validation, cancellation and byte equality OK");
}
module.exports={save,checkNames};
