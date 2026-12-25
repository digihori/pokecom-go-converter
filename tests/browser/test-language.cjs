const assert = require("node:assert/strict");
module.exports = async function testLanguage(page) {
    const el = id=>page.locator("#"+id);
    const select = (id,value)=>el(id).selectOption(value);
    const widthCheck = async ()=>{
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    };
    assert.equal(await page.locator("html").getAttribute("lang"),"ja");
    await page.evaluate(()=>window.scrollTo(0,0));
    await el("source").fill('10 PRINT "ABC"\n20 END');
    await page.waitForSelector("#download[href]");
    async function previewAt(width,name){
        await page.setViewportSize({width,height:900});
        await page.evaluate(()=>new Promise(done=>{window.scrollTo(0,0);requestAnimationFrame(()=>requestAnimationFrame(()=>done()));}));
        await page.screenshot({path:`build/${name}.png`,fullPage:true});
    }
    if(process.env.UI_PREVIEW) for(const width of [390,1280]) await previewAt(width,`ja-${width}`);
    const source=await el("source").inputValue(), wav=await el("download").getAttribute("href");
    await select("language","en");
    assert.equal(await page.locator("html").getAttribute("lang"),"en");
    assert.equal(await el("source").inputValue(),source);
    assert.equal(await el("download").getAttribute("href"),wav);
    assert.equal(await el("status").innerText(),"✓ Ready");
    assert.equal(await el("play").getAttribute("aria-label"),"Play");
    for (const width of [320,390,820,1280]) {
        await page.setViewportSize({width,height:900});
        await widthCheck();
        await page.evaluate(()=>new Promise(done=>{
            window.scrollTo(0,0);
            requestAnimationFrame(()=>requestAnimationFrame(()=>done()));
        }));
        if(process.env.UI_PREVIEW) await page.screenshot({path:'build/en-'+width+'.png',fullPage:true});
    }
    async function help(topic,language){
        await el("help").click();
        const dialog=el("guide");
        assert.equal(await dialog.locator("details[open]").getAttribute("id"),"guide-"+topic);
        const topics=dialog.locator("details");
        assert.equal(await topics.count(),7);
        for(const item of await topics.all()){
            if(!await item.evaluate(e=>e.open))await item.locator("summary").click();
            assert(await item.locator("p,ol").first().isVisible());
        }
        assert.equal(/[ぁ-龯]/.test(await dialog.innerText()),language==="ja");
        assert.match(await dialog.innerText(),/PC-1360K/);
        assert.match(await dialog.innerText(),/LOAD A/);
        assert(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth+1));
        if(language==="en")await page.getByText("Offline use",{exact:true}).waitFor();
        await page.keyboard.press("Escape");
        assert(await dialog.isHidden());
    }
    await page.setViewportSize({width:320,height:640});
    await help("create","en");
    assert.equal(await el("source").inputValue(),source);
    assert.equal(await el("download").getAttribute("href"),wav);
    await page.setViewportSize({width:1280,height:900});
    await page.reload();
    await page.getByText("✓ Ready offline",{exact:true}).waitFor();
    assert.notEqual(await el("source").inputValue(),source);
    await el("source").fill(source);
    await page.waitForSelector("#download[href]");
    const download=await require("./test-save.cjs").save(page,"download","My tape.WAV","My tape.wav");
    await el("readWav").check();
    await el("decode").click();
    assert.equal(await el("report").innerText(),"Choose a WAV file.");
    await select("decodeVendor","sharp");
    await el("recording").setInputFiles({name:"録音.wav",mimeType:"audio/wav",buffer:require("node:fs").readFileSync(await download.path())});
    await el("decode").click();
    await el("report").filter({hasText:"VENDOR_MISMATCH"}).waitFor();
    await select("decodeVendor","casio");
    await el("decode").click();
    await el("recovered").waitFor();
    assert.match(await el("detected").innerText(),/CASIO SAVE BASIC/);
    assert.equal(await el("candidateModel").locator("option").count(),2);
    await el("recording").setInputFiles({name:"other.wav",mimeType:"audio/wav",buffer:Buffer.from("invalid")});
    await select("decodeVendor","sharp");
    await select("track","1");
    assert(await el("previousResult").isVisible());
    await select("candidateModel","PB-110");
    await el("recovered").waitFor();
    assert.equal(await el("candidateModel").inputValue(),"PB-110");
    await select("candidateModel","PB-100");
    await el("recovered").waitFor();
    assert(await el("previousResult").isVisible());
    assert.match(await el("resultSource").innerText(),/録音.wav.*CASIO.*PB-100/);
    assert.equal(await el("decodeVendor").inputValue(),"sharp");
    await select("track","auto");
    const preview=await el("preview").textContent();
    assert.match(preview,/ABC/);
    assert.match(await el("report").innerText(),/segments/);
    await el("segments").locator("summary").click();
    assert.match(await el("segmentText").innerText(),/frames/);
    await el("segments").locator("summary").click();
    await select("language","auto");
    assert.equal(await page.locator("html").getAttribute("lang"),"ja");
    assert.match(await el("report").innerText(),/区間/);
    await help("decode","ja");
    assert.equal(await el("preview").textContent(),preview);
    assert.equal(await el("recording").evaluate(input=>input.files[0].name),"other.wav");
    await page.setViewportSize({width:390,height:844});
    await widthCheck();
    if(process.env.UI_PREVIEW) await page.screenshot({path:'build/ja-reader.png',fullPage:true});
    await el("toResult").click();
    assert(await el("recovered").evaluate(e=>e===document.activeElement));
    if(process.env.UI_PREVIEW) await previewAt(1280,"ja-reader-desktop");
    await page.setViewportSize({width:390,height:844});
    await el("makeWav").check();
    await page.waitForSelector("#download[href]");
    assert.equal(await el("vendor").inputValue(),"casio");
    assert.equal(await el("source").inputValue(),source);
    await el("toPlayer").click();
    assert(await el("play").evaluate(e=>e===document.activeElement));
    await el("source").fill("10 END");
    await page.waitForSelector("#download[href]");
    console.log("Offline language switch, editor, player, help, reload and responsive widths OK");
};
