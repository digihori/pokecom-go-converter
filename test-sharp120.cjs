// Run from the converter repository after node build.cjs. Chrome and Playwright required.
const fs=require("node:fs"), path=require("node:path"), os=require("node:os");
const assert=require("node:assert/strict");
const {execFileSync}=require("node:child_process");
const {createHash}=require("node:crypto");
const {chromium}=require("playwright");
const root=path.resolve("build/local");
const engine=require(path.join(root,"engine/sharp/sharp-s1.js"));
const hash=data=>createHash("sha256").update(data).digest("hex");
const model="pc-1360k", expected=Buffer.from(Array.from({length:65536},(_,i)=>(73*i+128)&255));
const duration=7200, lead=4500;
const auto=process.env.AUTO_CHANNEL==="1";
const MiB=1048576, round=x=>Number(x.toFixed(3));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

// Only the short 8 kHz transfer is generated in Node. Write the long fixture in blocks.
// Odd JUNK + pad prevents a reader that assumes a 44-byte WAV header from passing.
function fixture(file,rate) {
    const wav=Buffer.from(engine.encodeBin(model,"ROM",0,new Int8Array(expected)).buffer);
    assert.equal(wav.toString("ascii",36,40),"data");
    const source=wav.subarray(44,44+wav.readUInt32LE(40));
    const stride=rate===8000?1:4, total=rate*duration;
    const h=Buffer.alloc(54);
    h.write("RIFF"); h.writeUInt32LE(total*stride+46,4); h.write("WAVEJUNK",8);
    h.writeUInt32LE(1,16); h.write("fmt ",22); h.writeUInt32LE(16,26);
    h.writeUInt16LE(1,30); h.writeUInt16LE(stride===1?1:2,32);
    h.writeUInt32LE(rate,34); h.writeUInt32LE(rate*stride,38);
    h.writeUInt16LE(stride,42); h.writeUInt16LE(stride===1?8:16,44);
    h.write("data",46); h.writeUInt32LE(total*stride,50);
    const frames=Math.floor(source.length*rate/8000), start=lead*rate+137;
    const fd=fs.openSync(file,"wx");
    try {
        fs.writeFileSync(fd,h);
        assert(start+frames<total);
        const buf=Buffer.alloc(65536*stride);
        for(let i=0;i<total;i+=65536) {
            const n=Math.min(total-i,65536);
            buf.fill(stride===1?128:0);
            for(let j=Math.max(0,start-i);j<Math.min(n,start+frames-i);j++) {
                const value=source[Math.floor((i+j-start)*8000/rate)];
                if(stride===1) buf[j]=value;
                else buf[4*j+3]=value^128; // left silent, signed 16-bit right
            }
            fs.writeFileSync(fd,buf.subarray(0,n*stride));
        }
    } finally {fs.closeSync(fd)}
    assert.equal(fs.statSync(file).size,total*stride+54);
    return {rate,stride,total,frames,start,bytes:total*stride+54};
}

const types={js:"text/javascript",mjs:"text/javascript",html:"text/html",css:"text/css",
    webmanifest:"application/manifest+json",svg:"image/svg+xml",png:"image/png"};
const server=require("node:http").createServer((req,res)=>{
    const name=path.resolve(root,"."+(req.url==="/" ? "/index.html" : req.url));
    if(!name.startsWith(root+path.sep)||!fs.existsSync(name)||!fs.statSync(name).isFile()) return res.writeHead(404).end();
    res.setHeader("Content-Type",types[name.split(".").pop()]||"application/octet-stream");
    fs.createReadStream(name).pipe(res);
});

// Observe the dedicated worker rather than the page's separate V8 isolate.
async function monitor(browser) {
    const cdp=await browser.newBrowserCDPSession();
    let session,serial=0;
    const pending=new Map();
    cdp.on("Target.receivedMessageFromTarget",({sessionId,message})=>{
        if(sessionId!==session) return;
        const {id,result}=JSON.parse(message);
        pending.get(id)?.(result);
    });
    async function heap() {
        if(!session) {
            const {targetInfos}=await cdp.send("Target.getTargets");
            const target=targetInfos.find(t=>t.type==="worker" && t.url.endsWith("/sharp-worker.mjs"));
            if(!target) return;
            session=(await cdp.send("Target.attachToTarget",{targetId:target.targetId,flatten:false})).sessionId;
        }
        const id=++serial;
        const reply=new Promise(resolve=>pending.set(id,resolve));
        try {
            await cdp.send("Target.sendMessageToTarget",{sessionId:session,message:JSON.stringify({id,method:"Runtime.getHeapUsage"})});
            return await Promise.race([reply,sleep(300)]);
        } finally {pending.delete(id)}
    }
    return async function sample(active) {
        const {processInfo}=await cdp.send("SystemInfo.getProcessInfo");
        const ids=processInfo.map(p=>p.id).filter(id=>id>0);
        const output=execFileSync("ps",["-o","pid=,rss=","-p",ids.join(",")],{encoding:"utf8"});
        let renderer=0,chrome=0;
        for(const line of output.trim().split("\n")) {
            const [pid,kib]=line.trim().split(/\s+/).map(Number);
            chrome+=kib;
            if(processInfo.find(p=>p.id===pid)?.type==="renderer") renderer+=kib;
        }
        const mem=active?await heap().catch(()=>null):null;
        return {renderer:round(renderer/1024),chrome:round(chrome/1024),
            ...(mem?{heap:round(mem.usedSize/MiB),backing:round(mem.backingStorageSize/MiB)}:{})};
    };
}

async function run(file,info) {
    const browser=await chromium.launch({channel:"chrome",args:["--mute-audio"]});
    try {
        const context=await browser.newContext({locale:"ja-JP"});
        const url="http://127.0.0.1:"+server.address().port;
        const warm=await context.newPage();
        await warm.goto(url);
        await warm.getByText("✓ オフライン利用可").waitFor();
        await context.setOffline(true);
        const page=await context.newPage();
        await warm.close();
        await page.goto(url);
        await page.getByText("✓ チェック完了").waitFor();
        const el=id=>page.locator("#"+id);
        await el("vendor").selectOption("sharp");
        await el("model").selectOption(model);
        await el("kind").selectOption("bin");
        await el("readWav").check();
        if(info.stride===4 && !auto) await el("track").selectOption("1");
        await el("recording").setInputFiles(file);
        // Cancel during the first pass, then retry the same File from frame zero.
        await el("decode").click();
        await page.waitForFunction(()=>document.querySelector("#progress").value>0);
        await el("cancel").click();
        assert.match(await el("report").innerText(),/中止/);
        assert(await el("recovered").isHidden());
        await sleep(500);
        const sample=await monitor(browser);
        const baseline=await sample(false);
        const samples=[];
        await page.evaluate(()=>{
            const button=document.querySelector("#cancel");
            window.start=performance.now();
            const observer=new MutationObserver(()=>{
                if(button.disabled){window.end=performance.now();observer.disconnect()}
            });
            observer.observe(button,{attributes:true,attributeFilter:["disabled"]});
            document.querySelector("#decode").click();
        });
        for (;;) {
            const state=await page.evaluate(()=>({time:performance.now()-window.start,done:window.end,
                channel:document.querySelector("#report").textContent.match(/ch (\d+)/)?.[1],
                frames:document.querySelector("#progress").value}));
            if(state.done) break;
            assert(state.time<600000,"Timeout");
            const m=await sample(true);
            samples.push({s:round(state.time/1000),minutes:round(state.frames/info.rate/60),channel:state.channel,...m});
            if(samples.length%50===1) console.log(info.rate,samples.at(-1));
            await sleep(info.rate===8000?35:150);
        }
        const seconds=round(await page.evaluate(()=>(window.end-window.start)/1000));
        const report=await el("report").innerText();
        assert.match(report,/0000.*FFFF/,report);
        assert.match(report,/7200\.00/);
        assert.match(report,/ROM/);
        assert.equal(await el("progress").evaluate(p=>p.value),info.total);
        const [download]=await Promise.all([page.waitForEvent("download"),el("saveResult").click()]);
        const actual=fs.readFileSync(await download.path());
        assert(actual.equals(expected),"BIN mismatch");
        await sleep(1000);
        const after=await sample(false);
        const peak={};
        for(const key of ["renderer","chrome","heap","backing"]) {
            const values=samples.map(m=>m[key]).filter(Number.isFinite);
            peak[key]=values.length?Math.max(...values):null;
        }
        if(auto && info.stride===4) {
            for(const ch of ["1","2"]) assert(samples.some(s=>s.channel===ch && s.minutes>110),"Missing channel "+ch);
        }
        const result={...info,auto,chromeVersion:browser.version(),sha256:hash(actual),report,seconds,baseline,peak,after,samples};
        console.log(info.rate,seconds,baseline,peak,after,report,samples.length);
        fs.writeFileSync(path.resolve(process.env.RESULT_DIR||"build","sharp-"+info.rate+(auto?"-auto":"")+".json"),JSON.stringify(result,null,2));
        assert(peak.renderer>0 && peak.heap>0 && peak.backing!=null,"Memory telemetry missing");
    } finally {await browser.close()}
}

async function main(){
    const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"sharp120-"));
    try {
        for (const rate of (process.env.RATES||"8000,48000,44100").split(",").map(Number)) {
            assert([8000,44100,48000].includes(rate));
            const file=path.join(tmp,rate+".wav");
            try {await run(file,fixture(file,rate))}
            finally {fs.rmSync(file,{force:true})}
        }
    } finally {fs.rmdirSync(tmp)}
}
server.listen(0,"127.0.0.1",()=>main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close()));
