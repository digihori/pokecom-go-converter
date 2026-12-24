const fs = require('node:fs');
const crypto = require('node:crypto');
const hash = data => crypto.createHash('sha256').update(data).digest('hex');
const pins = {
  casio:'d5d3f0fe73a7d00aca42804bede7b75a5371eb5c6ce9704091aba0b0a99ae6be',
  sharp:'839a6b1445abf894539137640f1325265321066f0f3918e05721bb34021f9fcf'
};
const versions = {};
for (const [vendor,pin] of Object.entries(pins)) {
  const dir = 'site/engine/'+vendor+'/';
  const raw = fs.readFileSync(dir+'manifest.json');
  if (hash(raw)!==pin) throw Error(vendor+' manifest mismatch');
  const {api,vendor:id,version,sourceCommit,files,capabilities,dirty,entry,type} = JSON.parse(raw);
  if (api!=='0.1' || vendor!==id) throw Error('API mismatch');
  if (vendor==='casio' && (version!=='0.1.0-c3' || dirty!==false ||
      sourceCommit!=='1b4c380d3aab38557a6088150fbf246679f987b0' ||
      entry!=='worker.mjs' || type!=='module' || files.length!==8))
    throw Error('Unexpected CASIO C3 release');
  if (vendor==='sharp' && (version!=='s3-bin-1' || dirty!==false ||
      sourceCommit!=='6431ca7d87f47e9dc92feb1f98d3e9bd5d46d61b' ||
      entry!=='sharp.js' || files.length!==3 || capabilities.length!==25))
    throw Error('Unexpected SHARP engine release');
  for (const file of files) {
    if (hash(fs.readFileSync(dir+file.path))!==file.sha256) throw Error(file.path+' mismatch');
  }
  versions[vendor]={api,vendor,version,sourceCommit,capabilities};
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
