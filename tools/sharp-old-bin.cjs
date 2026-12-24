// Local adapter for the exact Kotlin/JS build below. Regenerate only from
// s3-direct-tail-1. Replace with an upstream Kotlin export on the next handoff.
const fs=require("node:fs");
const dir="site/engine/sharp/";
const hash=b=>require("node:crypto").createHash("sha256").update(b).digest("hex");
const read=file=>fs.readFileSync(dir+file,"utf8");
const manifest=read("manifest.json"), m=JSON.parse(manifest);
if(hash(manifest)!=="4c7751db727dafba6b7a4edb1f17b26f15762ec18a5a74650832db7b91dbbd26" ||
   m.files.some(f=>hash(read(f.path))!==f.sha256)) throw Error("Expected pinned s3-direct-tail-1");
const hook="  protoOf(BasicStream).finish = function () {";
const bridge=`  // OLD BASIC and BIN share the streaming signal decoder. Keep the
  // generated field names inside this version-pinned adapter.
  protoOf(BasicStream).finishOldBin = function () {
    if (!this.pw_1 || this.finishSignal() !== 0x62) throw Error("UNSUPPORTED_FORMAT");
    var raw = this.tw_1;
    if (raw.m() >= 19) {
      var size = raw.oq(16) * 256 + raw.oq(17) + 1;
      var end = 19 + size + Math.floor(size / 8);
      // PC-1245 recordings have a single extra 0F after the last check.
      // Never strip an in-band 0F, a missing check or arbitrary padding.
      if (raw.m() === end + 1 && raw.oq(end) === 0x0f)
        raw = new RawTransferByteSequence(raw.sm().subarray(0, end));
    }
    var bin = verified(OldPayloadDecoder_getInstance().qm(raw));
    return new BinResult(bin.vm_1, bin.ym_1, bin.ym_1 + bin.zm_1, bin.wm_1.sm());
  };
`;
const js=read("sharp-s1.js").replace(hook,bridge+hook);
const old=JSON.stringify(m.capabilities), version="s3-old-bin-1";
m.capabilities.push({...m.capabilities.find(c=>c.model==="pc-1245"&&c.kind==="basic"),
    kind:"bin",directions:["decode"],meta:["name","startAddress","endAddress","size"]});
const entry=read(m.entry).replace(m.version,version).replace(old,JSON.stringify(m.capabilities))
    .replace("      if (rate===44100",`      if (model==="pc-1245") {
        const stream=new api.BasicStream(model,rate,channels,bits,frames,ch);
        stream.finish=stream.finishOldBin;
        return stream;
      }
      if (rate===44100`);
if(!js.includes(bridge)||!entry.includes("stream.finishOldBin")||!entry.includes(JSON.stringify(m.capabilities)))throw Error("Adapter mismatch");
m.version=version;
fs.writeFileSync(dir+"sharp-s1.js",js);
fs.writeFileSync(dir+m.entry,entry);
for(const f of m.files) f.sha256=hash(read(f.path));
fs.writeFileSync(dir+"manifest.json",JSON.stringify(m,null,2)+"\n");
console.log(hash(read("manifest.json")));
