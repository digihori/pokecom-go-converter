// Run against an isolated local copy with Playwright and Chrome.
const {chromium} = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const current = path.join(__dirname, "../../build/local");
const types = {mjs:"text/javascript",js:"text/javascript", html:"text/html", css:"text/css", png:"image/png", webmanifest:"application/manifest+json",svg:"image/svg+xml"};
const recovery = process.env.RECOVERY === "1";
if (recovery) {
    assert(process.env.LEGACY_SITE);
    const identity = dir => {
        const {id,start_url,scope}=JSON.parse(fs.readFileSync(path.join(dir,"manifest.webmanifest")));
        return [id,start_url,scope];
    };
    for(const dir of [current,process.env.LEGACY_SITE]) assert.deepEqual(identity(dir),["./","./","./"]);
}
let version = 1;
const server = http.createServer((req, res) => {
    const root = (version===1 || (recovery && version===3)) && process.env.LEGACY_SITE ? path.resolve(process.env.LEGACY_SITE) : current;
    const file = path.resolve(root, "." + (req.url === "/" ? "/index.html" : req.url));
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
        res.writeHead(404).end();
        return;
    }
    res.setHeader("Content-Type", types[file.split(".").pop()] || "text/plain");
    const bytes = fs.readFileSync(file);
    if(req.url==="/sw.js") res.setHeader("Cache-Control","no-cache");
    res.end(!recovery && req.url === "/sw.js" ? bytes.toString().replace("pokecom-go-converter-", "pokecom-go-converter-v"+version+"-") : bytes);
});
async function run() {
    const browser = await chromium.launch({channel:"chrome",args:["--mute-audio"]});
    try {
        const context = await browser.newContext({locale:"ja-JP",viewport:{width:390,height:844}});
        const url = "http://127.0.0.1:" + server.address().port;
        const external=[];
        context.on("request", request=>{
            if (/^https?:/.test(request.url()) && !request.url().startsWith(url+"/")) external.push(request.url());
        });
        let page = await context.newPage();
        const open = async () => {
            page.setDefaultTimeout(6500);
            page.on("pageerror", console.error);
            page.on("console", m => {if(m.type()==="error")console.error(m.text())});
            await page.goto(url);
            await page.getByText("✓ オフライン利用可").waitFor();
            await page.getByText("✓ チェック完了").waitFor();
            assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        };
        await open();
        async function programs() {
            return page.evaluate(()=>new Promise((resolve,reject)=>{
                const request=indexedDB.open("pokecom-converter",1);
                request.onupgradeneeded=()=>request.result.createObjectStore("programs");
                request.onerror=()=>reject(request.error);
                request.onsuccess=()=>{
                    const db=request.result,tx=db.transaction("programs","readonly"),store=tx.objectStore("programs");
                    const keys=store.getAllKeys(),items=store.getAll();
                    tx.oncomplete=()=>{db.close();resolve([keys.result,items.result])};
                    tx.onabort=()=>reject(tx.error);
                };
            }));
        }
        async function applyUpdate(){
            version++;
            await context.setOffline(false);
            await page.evaluate(async()=> (await navigator.serviceWorker.ready).update());
            await page.locator("#apply").waitFor();
            if(version>2)assert.equal(await page.locator("#apply").innerText(),"更新");
            await Promise.all([page.waitForEvent("load"),page.locator("#apply").click()]);
            await page.getByText("✓ チェック完了").waitFor();
        }
        let before;
        if(process.env.LEGACY_SITE){
            await page.locator("#source").fill("10 END");
            await page.locator("#saveLocal").click();
            await page.getByText("一覧に保存しました").waitFor();
            await page.locator("#source").fill("10 X=1");
            await page.getByText("下書き保存済み").waitFor();
            if(recovery) before = await programs();
            await applyUpdate();
        }else{
            assert.equal(await page.evaluate(async()=> (await indexedDB.databases()).length),0);
        }
        async function checkCache(dir){
            const sw=fs.readFileSync(path.join(dir,"sw.js"),"utf8");
            const key="pokecom-go-converter-"+sw.match(/prefix \+ "([a-f0-9]+)"/)[1];
            const count=sw.split("const assets = [")[1].split("].map")[0].split(",").length;
            assert.deepEqual(await page.evaluate(async()=>Promise.all((await caches.keys()).map(async k=>
                [k,(await (await caches.open(k)).keys()).length]))),[[key,count]]);
            console.log(key,count);
        }
        if(recovery) await checkCache(current);
        const initial=await page.locator("#source").inputValue();
        assert.match(initial,/HELLO PB/);
        const legacy=await programs();
        if(process.env.LEGACY_SITE){
            assert(legacy[1].some(item=>item.saved && item.source==="10 END"));
            assert(legacy[1].some(item=>item.source==="10 X=1"));
        }
        assert.equal(await page.locator("#saveLocal,#browse,#library,#saved,#editResult").count(),0);
        await page.locator("#source").fill("10 X=2");
        await page.close();
        await context.setOffline(true);
        page = await context.newPage();
        await open();
        assert.equal(await page.locator("#source").inputValue(),initial);
        await page.locator("#source").fill("10 END");
        await page.getByText("✓ チェック完了").waitFor();
        for (const id of ["export","download"]) {
            const file=await require("./test-save.cjs").save(page,id);
            const bytes = fs.readFileSync(await file.path());
            assert.equal(id==="export"?bytes.toString():bytes.toString("ascii",0,4),id==="export"?"10 END":"RIFF");
        }
        if(recovery){
            // Legacy #apply explicitly calls saveDraft() before activation.
            const draft=before[0].indexOf("draft");
            assert(draft>=0 && legacy[1][draft].date>=before[1][draft].date);
            before[1][draft].date=legacy[1][draft].date;
            assert.deepEqual(legacy,before);
            assert.deepEqual(await programs(),legacy);
            await applyUpdate();
            await checkCache(process.env.LEGACY_SITE);
            await page.close();
            await context.setOffline(true);
            page=await context.newPage();
            await open();
            await page.getByText("下書きを復元").waitFor();
            assert.equal(await page.locator("#source").inputValue(),"10 X=1");
            assert.deepEqual(await programs(),before);
            await page.locator("#browse").click();
            page.once("dialog", d=>d.accept());
            await page.locator("#entries button").first().click();
            assert.equal(await page.locator("#source").inputValue(),"10 END");
            assert.deepEqual(external,[]);
            console.log("Offline migration and rollback, draft and saved program OK");
            return;
        }
        await require("./test-save.cjs").checkNames(page);
        await page.locator("#play").click();
        await page.getByLabel("一時停止").click();
        console.log("Offline restart, BAS/WAV downloads and playback OK");
        await applyUpdate();
        assert.equal(await page.locator("#source").inputValue(),initial);
        assert.deepEqual(await programs(),legacy);
        console.log("Update without draft restoration, existing records unchanged OK");
        await context.setOffline(true);
        await require("./test-language.cjs")(page);
        await require("./integration.cjs")(page);
        await require("./test-detection.cjs")(page);
        await require("./test-diagnostics.cjs")(page);
        await require("./test-steps.cjs")(page);
        const player=await context.newPage();
        player.setDefaultTimeout(10000);
        await player.goto(url);
        await player.locator("#sample").click();
        await player.waitForSelector("#download[href]");
        await require("./test-playback.cjs")(player);
        await require("./test-binary-view.cjs")(player);
        await require("./test-machine-import.cjs")(player);
        await player.close();
        for(const locale of ["en-GB","fr-FR"]){
            const fresh=await browser.newPage({locale});
            fresh.setDefaultTimeout(8000);
            await fresh.goto(url);
            await fresh.getByText("✓ Ready offline",{exact:true}).waitFor();
            assert.equal(await fresh.locator("html").getAttribute("lang"),"en");
            await fresh.locator("#language").selectOption("ja");
            await fresh.reload();
            await fresh.getByText("✓ チェック完了").waitFor();
            await fresh.close();
        }
        console.log("English regional locale, fallback and Japanese override OK");
        assert.deepEqual(await programs(),legacy);
        assert.deepEqual(external,[]);
        console.log("No external requests");
    } finally { await browser.close(); }
}
server.listen(0,"127.0.0.1",()=>run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close()));
