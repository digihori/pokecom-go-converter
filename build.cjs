const fs = require('node:fs');
const crypto = require('node:crypto');
const hash = data => crypto.createHash('sha256').update(data).digest('hex');
const pins = {
  casio:'cca48c3fb134bfdc0b997e6136841d1845c8281c2c03bd2d504b1231a1d2bed6',
  sharp:'97c2d764f6e5dd96e64966b7de775b43559bb635265ec4333a28bb3493311173'
};
const versions = {};
for (const [vendor,pin] of Object.entries(pins)) {
  const dir = 'site/engine/'+vendor+'/';
  const raw = fs.readFileSync(dir+'manifest.json');
  if (hash(raw)!==pin) throw Error(vendor+' manifest mismatch');
  const {api,vendor:id,version,sourceCommit,files,capabilities,dirty,entry,type} = JSON.parse(raw);
  if (api!=='0.1' || vendor!==id) throw Error('API mismatch');
  if (vendor==='casio' && (version!=='0.1.1-c3' || dirty!==false ||
      sourceCommit!=='185e2e363602fcc3bfe37bd8a45d411f5684285e' ||
      entry!=='worker.mjs' || type!=='module' || files.length!==8))
    throw Error('Unexpected CASIO C3 release');
  if (vendor==='sharp' && (version!=='s3-bin-2' || dirty!==false ||
      sourceCommit!=='829120b4e676f8bfd078563f758900566747cbdd' ||
      entry!=='sharp.js' || files.length!==3 || capabilities.length!==25))
    throw Error('Unexpected SHARP engine release');
  for (const file of files) {
    if (hash(fs.readFileSync(dir+file.path))!==file.sha256) throw Error(file.path+' mismatch');
  }
  const webCaps=vendor==='sharp' ? require('./site/sharp-output.mjs').sharpCapabilities(capabilities) : capabilities;
  versions[vendor]={api,vendor,version,sourceCommit,capabilities:webCaps};
}
const out = 'build/local/';
const assets = [], digest = crypto.createHash('sha256');
function write(name, content) {
  fs.mkdirSync(require('node:path').dirname(out+name),{recursive:true});
  fs.writeFileSync(out+name, content);
  digest.update(name).update(content);
  if(name!=='_headers') assets.push('./'+(name==='index.html'?'':name));
}
for(const name of fs.readdirSync('site',{recursive:true}).sort()) {
  if(name!=='sw.js' && fs.statSync('site/'+name).isFile()) write(name, fs.readFileSync('site/'+name));
}
write('versions.js','const engines = '+JSON.stringify(versions)+';');
const sw=fs.readFileSync('site/sw.js','utf8');
fs.writeFileSync(out+'sw.js',sw.replace('__VERSION__',digest.update(sw).digest('hex').slice(0,24))
  .replace('[__ASSETS__]',JSON.stringify(assets)));
console.log('Verified engines, built local site with',assets.length,'offline assets');
