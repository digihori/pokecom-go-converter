// Extend the pinned decode-only Kotlin/JS bundle. OldPayloadEncoder.encodeBinary
// was removed by dead-code elimination. Restore its header layout and reuse the
// original OLD name, body, signal and WAV encoders.
const fs=require("node:fs"), dir="site/engine/sharp/";
const hash=b=>require("node:crypto").createHash("sha256").update(b).digest("hex");
const read=file=>fs.readFileSync(dir+file,"utf8");
const manifest=read("manifest.json"), m=JSON.parse(manifest);
if(hash(manifest)!=="a29e743ff4a4c1321443a6b4a5f5f53cd0354b080224e969a4d9139faa881383" ||
   m.files.some(f=>hash(read(f.path))!==f.sha256)) throw Error("Expected pinned s3-old-bin-1");
const hook="  function encodeBin(model, name, startAddress, bytes) {";
const bridge=`
    if (model === "pc-1245") {
      if (!Number.isInteger(startAddress) || startAddress < 0 || !bytes.length ||
          startAddress + bytes.length > 65536) throw Error("ADDRESS_RANGE");
      if (typeof name !== "string" || !/^[A-Z0-9]{0,7}$/.test(name)) throw Error("INVALID_NAME");
      var checks = OldTransferChecksum_instance;
      var body = checks.qn(new LogicalByteSequence(bytes)).sm();
      var oldRaw = new Int8Array(19 + body.length);
      oldRaw[0] = 0x62;
      var encoder = OldPayloadEncoder_instance;
      writeNameSection(encoder, oldRaw, 1, normalizeFilename(encoder, name).fn_1);
      var endOffset = bytes.length - 1;
      var meta = new Int8Array([0, 0, 0, 0x60, startAddress >>> 8, startAddress, endOffset >>> 8, endOffset]);
      oldRaw.set(meta, 10);
      oldRaw[18] = checks.nm(checks.pm(new LogicalByteSequence(meta)));
      oldRaw.set(body, 19);
      var oldSignal = verified(OldSignalEncoder_instance.ep(new RawTransferByteSequence(oldRaw)));
      return verified(PcmWavWriter_instance.jp(oldSignal)).iq_1.sm();
    }`;
const js=read("sharp-s1.js").replace(hook,()=>hook+bridge);
const old=JSON.stringify(m.capabilities), version="s3-old-bin-2";
m.capabilities.find(c=>c.model==="pc-1245"&&c.kind==="bin").directions=["encode","decode"];
const entry=read(m.entry).replace(m.version,version).replace(old,JSON.stringify(m.capabilities));
if(!js.includes(bridge)||!entry.includes(JSON.stringify(m.capabilities)))throw Error("Adapter mismatch");
m.version=version;
fs.writeFileSync(dir+"sharp-s1.js",js);
fs.writeFileSync(dir+m.entry,entry);
for(const f of m.files) f.sha256=hash(read(f.path));
fs.writeFileSync(dir+"manifest.json",JSON.stringify(m,null,2)+"\n");
console.log(hash(read("manifest.json")));
