// Private LAN only. Never add this runner or fixtures to site/.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import {execFile,execFileSync} from "node:child_process";
import {createHash,randomBytes} from "node:crypto";
import {createRequire} from "node:module";
import assert from "node:assert/strict";
import recordings from "../fixtures/test-recordings.cjs";
import {execute} from "../../build/local/engine/casio/adapter.mjs";
globalThis["sharp-s1"]=createRequire(import.meta.url)("../../build/local/engine/sharp/sharp-s1.js");
globalThis.self=globalThis;
await import("../../build/local/sharp-worker.mjs");
const manual=process.env.TEST_MANUAL==="1";
const host=process.env.TEST_HOST||"127.0.0.1";
const prefix="/"+randomBytes(24).toString("hex")+"/";
const assets=new Map();
const types={js:"text/javascript",mjs:"text/javascript",css:"text/css",html:"text/html",png:"image/png",svg:"image/svg+xml"};
const root="build/local";
for(const name of fs.readdirSync(root,{recursive:true})){
    if(name==="sw.js"||!Object.hasOwn(types,path.extname(name).slice(1)))continue;
    assets.set(name,fs.readFileSync(path.join(root,name)));
}
// The baseline uses the same engines and generated version metadata.
if(process.env.TEST_BASELINE==="1"){
    for(const name of ["index.html","style.css","app.js","offline.js","detection.js","diagnostics.js","workspace.js"])
        assets.set(name,execFileSync("git",["show","07afa5c:site/"+name]));
    assets.delete("prefix.mjs");
}
assets.set("index.html",assets.get("index.html").toString()
    .replace("connect-src 'none'","connect-src 'self'").replace(/<link rel="manifest".*?>/,"")
    .replace("</html>",'<script defer src="mobile-real.js"></script></html>'));
assets.set("mobile-real.js",fs.readFileSync(new URL(process.env.TEST_UI==="1"?"mobile-ui.js":"mobile-real.js",import.meta.url)));
const cases=[],files=[];
let answer;
self.postMessage=m=>{answer=m};
for(const [index,c] of [...recordings.casioRecordings(),...recordings.sharpRecordings()].entries()){
    const vendor=c.model?"sharp":"casio",model=c.model||"PB-100",kind=c.kind||"basic";
    const file=await fs.openAsBlob(c.path);
    const job={jobId:index+1,op:"decode",api:"0.1",vendor,model,kind,channel:"auto",file,detect:true};
    if(c.model)await self.onmessage({data:job});
    else answer=await execute(job,new AbortController().signal,()=>{});
    assert.equal(answer.event,"result",c.name);
    const expected=Buffer.from(answer.bytes??answer.text);
    assert.equal(createHash("sha256").update(expected).digest("hex"),c.sha,c.name);
    files.push(c.path);
    assets.set("expected/"+index,expected);
    cases.push({index,name:c.name,vendor,model,kind,format:c.format,rate:answer.meta.pcm.sampleRate,
        start:c.start,size:c.size,length:file.size});
}
assets.set("cases",JSON.stringify({manual,cases,regression:process.env.TEST_REGRESSION==="1"}));
let peer;
const server=http.createServer((req,res)=>{
    res.setHeader("Cache-Control","no-store");
    res.setHeader("Referrer-Policy","no-referrer");
    const key=req.url.slice(prefix.length);
    if(!req.url.startsWith(prefix)|| (peer && req.socket.remoteAddress!==peer) || (!peer && key!==""))
        return res.writeHead(404).end();
    peer??=req.socket.remoteAddress;
    if(key==="results" && req.method==="POST"){
        let body="";
        req.on("data",b=>{if(body.length<1024)body+=b});
        req.on("end",()=>{
            res.writeHead(204).end();
            if(body.length>1024||!/^[\w .,:{}"\[\]-]+$/.test(body))return;
            console.log(new Date().toISOString(),body);
            if(body.includes('"event":"complete"'))server.close();
        });
        return;
    }
    const i=/^wav\/(\d+)$/.exec(key)?.[1];
    if(i!==undefined && Object.hasOwn(files,i)){
        res.writeHead(200,{"Content-Type":"audio/wav","Content-Length":cases[i].length});
        const stream=fs.createReadStream(files[i]);
        stream.on("error",()=>res.destroy());
        res.on("close",()=>stream.destroy());
        return stream.pipe(res);
    }
    const name=key||"index.html";
    if(!assets.has(name))return res.writeHead(404).end();
    res.setHeader("Content-Type",types[path.extname(name).slice(1)]||"application/octet-stream");
    res.end(assets.get(name));
});
server.listen(0,host,()=>{
    const url="http://"+host+":"+server.address().port+prefix;
    if(process.env.TEST_ANDROID==="1"){
        assert.equal(host,"127.0.0.1");
        const socket="tcp:"+server.address().port;
        execFileSync("adb",["-d","reverse","--no-rebind",socket,socket]);
        server.once("close",()=>execFileSync("adb",["-d","reverse","--remove",socket]));
        execFile("adb",["-d","shell","am","start","-a","android.intent.action.VIEW","-d",url,"-p","com.android.chrome"],
            err=>{console.log(err?"Open failed":"Opened Android Chrome");if(err && !peer)server.close()});
    }else if(process.env.IOS_UDID)execFile("xcrun",["devicectl","device","process","openURL","--device",process.env.IOS_UDID,"--timeout","15",url],
        err=>{console.log(err?"Open failed":"Opened test URL");if(err && !peer)server.close()});
    else console.log(url);
});
setTimeout(()=>server.close(),process.env.TEST_ANDROID==="1"?1800000:600000).unref();
