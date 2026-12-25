// Apply to the pinned s3-detect-1 bundle. Run from the converter root.
const fs=require("node:fs"), path=require("node:path"), {execFileSync}=require("node:child_process");
const hash=b=>require("node:crypto").createHash("sha256").update(b).digest("hex");
const src=path.resolve(process.argv[2]||"../pgp/pokecom-go-plus/core/web-s1");
const dir="site/engine/sharp/", manifest=dir+"manifest.json";
const m=JSON.parse(fs.readFileSync(manifest));
const cwd=fs.mkdtempSync(path.resolve("build/tail-"));
for(const name of ["direct.c","compile-signal.sh"]) fs.copyFileSync(path.join(src,name),path.join(cwd,name));
function compile(){
    execFileSync("sh",["compile-signal.sh","direct"],{cwd});
    return fs.readFileSync(path.join(cwd,"build/direct.wasm")).toString("base64");
}
const before=compile();
execFileSync("patch",["direct.c",path.resolve("tools/legacy/sharp-direct-tail.patch")],{cwd});
const after=compile();
const file=dir+"sharp-s1.js", js=fs.readFileSync(file,"utf8");
if(["s3-direct-tail-1","s3-old-bin-1","s3-old-bin-2"].includes(m.version) && js.includes(after)) {
    console.log("Patched Wasm matches the packaged module");
    process.exit(0);
}
if(hash(fs.readFileSync(manifest))!=="c9cd2210fe64eab88d930213a0e01d751f691a0d50298274da9bc7bbb73a04b5" ||
   !js.includes(before) || m.files.some(f=>hash(fs.readFileSync(dir+f.path))!==f.sha256))
    throw Error("Expected original s3-detect-1 artifacts and matching Wasm compiler");
fs.writeFileSync(file,js.replace(before,after));
const entry=dir+m.entry;
m.version="s3-direct-tail-1";
fs.writeFileSync(entry,fs.readFileSync(entry,"utf8").replace("s3-detect-1",m.version));
for(const f of m.files) f.sha256=hash(fs.readFileSync(dir+f.path));
fs.writeFileSync(manifest,JSON.stringify(m,null,2)+"\n");
console.log(hash(fs.readFileSync(manifest)));
