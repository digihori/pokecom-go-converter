// Only expected metadata belongs in Git. Keep recordings outside the site.
const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(process.env.POKECOM_TEST_DATA || path.join(__dirname,"../../local-data"));
const fixtures=[
    // BASIC hashes cover the UTF-8 BAS saved by the previous Chrome verification.
    ["1245","basic","OLD",253,"5dd34804ec4563909d16fb287077cc48010a9fcfbde6db9e1524079eb4de8a04"],
    ["1401","basic","S1",2940,"fea0b488b70c4c74bd1755c7982bbb1c32b0ba9ee115c95fccfbcfb0d4c1a5d3"],
    ["1360k","basic","S2",3141,"5c91967f11e5b37601c5b546cd23a12937c418650d62bdaab93f295246800387"],
    ["1245","bin","OLD",1024,"43be0ec02301265934f01ddd99d44a34b56ba827d653eb12af0e613626e08810",0xc200],
    ["1401","bin","S1",1623,"b17314794fcc7614f45a99ee02b620100ce9b961dd949d55effc30807dd962b8",0x3e00],
    ["1360k","bin","S1",14752,"18b69775a4f837392cb29e9039744fe78f72a2fef570659d8581d75cc7f8d7bd",0xc030]
];
function sharpRecordings(dir=root,optional=false){
    const cases=fixtures.flatMap(([id,kind,format,size,sha,start])=>[44100,48000].map(rate=>{
        const name=`${kind==="basic"?"bas":"bin"}-real-${id}-${Math.floor(rate/1000)}k.wav`;
        return {name,path:path.resolve(dir,name),model:"pc-"+id,kind,format,size,sha,start,rate};
    }));
    return checkFiles(cases,dir,optional && !process.env.POKECOM_TEST_DATA);
}
function casioRecordings(dir=process.env.CASIO_RECORDINGS||root,optional=false){
    const cases=[
        ["casio-bas-save.wav","SAVE","03de60852d21159bf89e69691e1e057f57507e2c2732f4c4cf0453557cd124c0"],
        ["casio-bas-savea.wav","SAVE A","f46afef79f00dd296a2c40680a771e8c24631bc0638394dd511da19e17f91be6"]
    ].map(([name,format,sha])=>({name,format,sha,path:path.resolve(dir,name)}));
    // Accept the original C1 filenames when an external CASIO folder is supplied.
    if(process.env.CASIO_RECORDINGS && path.resolve(dir)===path.resolve(process.env.CASIO_RECORDINGS)){
        for(const item of cases){
            const source=path.resolve(dir,item.name.replace("casio-bas-","fox-"));
            if(!fs.existsSync(item.path) && fs.existsSync(source)) item.path=source;
        }
    }
    return checkFiles(cases,dir,optional && !process.env.CASIO_RECORDINGS && !process.env.POKECOM_TEST_DATA);
}
function checkFiles(cases,dir,optional){
    const missing=cases.filter(c=>!fs.existsSync(c.path));
    if(optional && missing.length===cases.length) return [];
    if(missing.length)throw Error("Missing recordings in "+dir+": "+missing.map(c=>c.name).join(", "));
    return cases;
}
module.exports={root,sharpRecordings,casioRecordings};
