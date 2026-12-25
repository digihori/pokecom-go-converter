// Run after building the matching release. Only use recordings after Chrome restarts offline.
const {chromium}=require("playwright");
const fs=require("node:fs"), path=require("node:path"), os=require("node:os");
const assert=require("node:assert/strict");
const hash=b=>require("node:crypto").createHash("sha256").update(b).digest("hex");
const url="https://pokecom-go-converter.pages.dev/";
const root=path.join(__dirname,"../../build/local");
const fixtures=require("../fixtures/test-recordings.cjs");
async function run(){
    assert.equal(fixtures.casioRecordings().length,2);
    assert.equal(fixtures.sharpRecordings().length,12);
    const dir=fs.mkdtempSync(path.join(os.tmpdir(),"converter-production-"));
    const bad=[];
    let ctx;
    async function start(offline){
        ctx=await chromium.launchPersistentContext(dir,{channel:"chrome",locale:"ja-JP",offline,
            args:["--mute-audio",...(offline?["--host-resolver-rules=MAP * ~NOTFOUND"]:[])]});
        ctx.on("request",r=>{
            if(/^https?:/.test(r.url()) && (!r.url().startsWith(url)||r.method()!=="GET")) bad.push(r.method()+" "+r.url());
        });
        const page=ctx.pages()[0]||await ctx.newPage();
        page.setDefaultTimeout(20000);
        page.on("pageerror",e=>bad.push(String(e)));
        const res=await page.goto(url);
        assert.equal(res.status(),200);
        if(offline) assert(res.fromServiceWorker());
        assert.equal(await page.evaluate(()=>navigator.onLine),!offline);
        await page.getByText("✓ オフライン利用可").waitFor();
        await page.getByText("✓ チェック完了").waitFor();
        const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");
        const key="pokecom-go-converter-"+sw.match(/prefix \+ "([a-f0-9]+)"/)[1];
        const names=JSON.parse(sw.split("const assets = ")[1].split(".map(")[0]);
        const cached=await page.evaluate(async()=>{
            const keys=await caches.keys(), cache=await caches.open(keys[0]);
            return {keys,files:await Promise.all((await cache.keys()).map(async r=>{
                const bytes=await (await cache.match(r)).arrayBuffer();
                return [r.url,Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),x=>x.toString(16).padStart(2,"0")).join("")];
            }))};
        });
        assert.deepEqual(cached.keys,[key]);
        assert.deepEqual(Object.fromEntries(cached.files),Object.fromEntries(names.map(n=>
            [new URL(n,url).href,hash(fs.readFileSync(path.join(root,n.slice(2)||"index.html")))])));
        console.log(offline?"Offline restart":"Online install",key,names.length,"hashes OK");
        return page;
    }
    try{
        const online=await start(false);
        assert.equal(hash(await (await ctx.request.get(url+"sw.js")).body()),hash(fs.readFileSync(path.join(root,"sw.js"))));
        assert.equal(await online.evaluate(async()=>{
            const reg=await navigator.serviceWorker.ready;
            await reg.update();
            return !reg.waiting&&!reg.installing;
        }),true);
        await online.reload();
        await online.waitForSelector("#download[href]");
        await require("./test-playback.cjs")(online);
        await ctx.close();
        ctx=null;
        const page=await start(true);
        await require("./test-language.cjs")(page);
        await require("./integration.cjs")(page);
        await require("./test-detection.cjs")(page);
        await require("./test-diagnostics.cjs")(page);
        assert.deepEqual(bad,[]);
        console.log("Production OK");
    }finally{
        if(ctx)await ctx.close();
        fs.rmSync(dir,{recursive:true,force:true});
    }
}
async function update(old){
    const files=new Set();
    for(const line of fs.readFileSync(path.join(old,"SHA256SUMS"),"utf8").trim().split("\n")){
        const [expected,name]=line.split("  ");
        if(!name.startsWith("site/"))continue;
        assert.equal(hash(fs.readFileSync(path.join(old,name))),expected);
        files.add(name.slice(5));
    }
    const browser=await chromium.launch({channel:"chrome"});
    try{
        const ctx=await browser.newContext({locale:"ja-JP"});
        // Seed the isolated profile with the archived site, then use live HTTPS.
        await ctx.route(url+"**",r=>{
            const file=new URL(r.request().url()).pathname.slice(1)||"index.html";
            if(files.has(file))return r.fulfill({path:path.join(old,"site",file)});
            return r.abort();
        });
        const p=await ctx.newPage();
        p.setDefaultTimeout(20000);
        await p.goto(url);
        await p.getByText("✓ オフライン利用可").waitFor();
        const keys=()=>p.evaluate(()=>caches.keys());
        assert.deepEqual(await keys(),["pokecom-go-converter-7e8e9a48df13abdd103f5194"]);
        await p.fill("#source","10 END");
        await p.click("#saveLocal");
        await p.getByText("一覧に保存しました").waitFor();
        await p.fill("#source","10 X=1");
        await p.getByText("下書き保存済み").waitFor();
        await ctx.unrouteAll({behavior:"wait"});
        await p.evaluate(async()=>{await (await navigator.serviceWorker.ready).update()});
        await p.waitForSelector("#apply");
        console.log("Update offered",await keys());
        await Promise.all([p.waitForEvent("load"),p.click("#apply")]);
        await p.getByText("✓ チェック完了").waitFor();
        const version=fs.readFileSync(path.join(root,"sw.js"),"utf8").match(/prefix \+ "([a-f0-9]+)"/)[1];
        assert.deepEqual(await keys(),["pokecom-go-converter-"+version]);
        assert.match(await p.inputValue("#source"),/HELLO PB/);
        const items=await p.evaluate(()=>new Promise((resolve,reject)=>{
            const r=indexedDB.open("pokecom-converter");
            r.onerror=()=>reject(r.error);
            r.onsuccess=()=>{
                const a=r.result.transaction("programs").objectStore("programs").getAll();
                a.onerror=()=>reject(a.error);
                a.onsuccess=()=>resolve(a.result);
            };
        }));
        assert(items.some(x=>x.saved&&x.source==="10 END")&&items.some(x=>x.source==="10 X=1"));
        console.log("Update and data retention OK");
    }finally{await browser.close()}
}
const backup=process.env.PRODUCTION_BACKUP;
(backup?update(backup):run()).catch(e=>{console.error(e);process.exitCode=1});
