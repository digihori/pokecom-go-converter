const assert=require("node:assert/strict");
const fs=require("node:fs");
const {save}=require("./test-save.cjs");

module.exports=async function checkSteps(page){
    const el=id=>page.locator("#"+id);
    await el("language").selectOption("ja");
    await el("makeWav").check();
    await el("vendor").selectOption("casio");
    await el("model").selectOption("PB-100");
    await el("sample").click();
    assert.equal(await el("memory").count(),0);
    const lines=n=>Array.from({length:n},(_,i)=>(i+1)+" END").join("\n");
    async function check(steps){
        await page.waitForSelector("#download[href]");
        assert.equal(await el("steps").innerText(),steps.toLocaleString("en-US")+" ステップ");
        assert.equal(await el("stepNotice").isVisible(),steps>1568);
        assert.deepEqual(await page.locator("#stepGauges meter").evaluateAll(ms=>ms.map(m=>[m.value,m.max])),
            [[Math.min(steps,1568),1568]]);
        assert.equal(await el("error").textContent(),"");
    }
    await el("single").check();
    for(const n of [136,137,175,392,393]){
        await el("source").fill(lines(n));
        await check(n*4);
    }
    await el("language").selectOption("en");
    assert.equal(await el("stepNotice").innerText(),"Check device capacity");
    assert.equal(await el("steps").innerText(),"1,572 steps");
    await el("language").selectOption("ja");
    await el("model").selectOption("PB-110");
    await el("source").fill("[P0]\n"+lines(200)+"\n[P9]\n"+lines(193));
    await check(800);
    await el("bank").selectOption("9");
    await check(772);
    await el("all").check();
    await check(1572);
    const wav=await save(page,"download");
    assert.equal(fs.readFileSync(await wav.path()).toString("ascii",0,4),"RIFF");
    await el("source").fill(lines(393)+"\n394 X=");
    await el("error").filter({hasText:/394/}).waitFor();
    assert.equal(await el("download").getAttribute("href"),null);
    await el("source").fill("");
    assert(await el("stepGauges").isHidden());
    await el("single").check();
    await el("sample").click();
    await el("vendor").selectOption("sharp");
    assert(await el("stepGauges").isHidden());
    console.log("CASIO gauges, bilingual notice, SAVE and SAVE A above capacity, syntax errors OK");
};
