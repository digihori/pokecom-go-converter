// Temporary LAN test harness. Serve a restricted, random path, never the repository.
const fs=require("node:fs"), path=require("node:path"), http=require("node:http");
const host=process.env.TEST_HOST||"127.0.0.1";
const rate=Number(process.env.TEST_RATE??8000);
const noisy=process.env.TEST_NOISE==="1";
const profile=process.env.TEST_PROFILE==="1";
if(![8000,44100,48000].includes(rate) || ((profile || noisy) && rate===8000)) throw Error("Invalid TEST_RATE");
const root=path.resolve("build/local");
const prefix="/"+require("node:crypto").randomBytes(20).toString("hex")+"/";
const types={js:"text/javascript",mjs:"text/javascript",css:"text/css",html:"text/html",png:"image/png",svg:"image/svg+xml"};
const assets=new Map();
for(const name of fs.readdirSync(root,{recursive:true})) {
    if(!fs.statSync(path.join(root,name)).isFile()) continue;
    if(!types[name.split(".").pop()] || name==="sw.js") continue;
    assets.set(name,fs.readFileSync(path.join(root,name)));
}
assets.set("index.html",assets.get("index.html").toString()
    .replace("connect-src 'none'","connect-src 'self'").replace(/<link rel="manifest".*?>/,"")
    .replace("</html>",'<script defer src="mobile-high.js"></script><script defer src="mobile-test.js"></script></html>'));
assets.set("mobile-high.js",fs.readFileSync(path.join(__dirname,"mobile-high.js")));
assets.set("mobile-test.js",fs.readFileSync(path.join(__dirname,"mobile-test.js")));
assets.set("mobile-profile.mjs",fs.readFileSync(path.join(__dirname,"mobile-profile.mjs")));
const server=http.createServer((req,res)=>{
    res.setHeader("Cache-Control","no-store");
    res.setHeader("Referrer-Policy","no-referrer");
    if(!req.url.startsWith(prefix)) return res.writeHead(404).end();
    const key=req.url.slice(prefix.length).split("?")[0]||"index.html";
    if(key==="results" && req.method==="POST") {
        let body="";
        req.on("data",chunk=>{if(body.length<1024) body+=chunk});
        req.on("end",()=>{
            if(body.length<1024 && /^[\w .,:{}"\[\]-]+$/.test(body)) console.log(new Date().toISOString(),body);
            res.writeHead(204).end();
        });
        return;
    }
    if(!assets.has(key)) return res.writeHead(404).end();
    res.setHeader("Content-Type",types[key.split(".").pop()]);
    res.end(assets.get(key));
});
server.listen(0,host,()=>{
    const url="http://"+host+":"+server.address().port+prefix+(rate===8000?"":"?rate="+rate)+(profile?"&profile=1":"")+(noisy?"&noise=1":"");
    console.log(url);
    if(process.env.IOS_UDID) require("node:child_process").execFile("xcrun",
        ["devicectl","device","process","openURL","--device",process.env.IOS_UDID,"--timeout","12",url+(process.env.LOCK_ONLY==="1"?"#lock":"")],
        err=>console.log(err?err.message:"Opened test URL"));
});
setTimeout(()=>server.close(),60*60*1000).unref();
