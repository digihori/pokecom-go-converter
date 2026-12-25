import assert from "node:assert/strict";
import {readMachineCode} from "../../site/machine-code.mjs";
const read=(text,ext="hex")=>readMachineCode(new File([text],"test."+ext));
function record(type,addr,bytes=[]){
    const data=[bytes.length,addr>>8,addr&255,type,...bytes];
    return ":"+Buffer.from([...data,-data.reduce((a,b)=>a+b,0)&255]).toString("hex");
}
const eof=":00000001FF";
async function check(text,ext,address,values,padding=0){
    const image=await read(text,ext);
    assert.equal(image.address,address);
    assert.equal(image.padding,padding);
    assert.deepEqual(Buffer.from(image.bytes),Buffer.from(values));
}
const sample=[1,2,3,4];
await check(Uint8Array.from(sample),"BIN",undefined,sample);
for(const ext of ["dmp","HeX"]){
    await check("\uFEFF;example\r\nC202 : 0304:FF # comment\rc200 01 02\n\x1a",ext,0xc200,sample);
    await check("0003 04\n0000:0102",ext,0,[1,2,0,4],1);
}
for(const ext of ["HEX","iHx"]){
    await check("\uFEFF # data\n  :04C200000102030430\r\n"+eof,ext,0xc200,sample);
    await check([record(2,0,[12,0]),record(0,0x202,[3,4]),record(4,0,[0,0]),
        record(0,0xc200,[1,2]),record(3,0,sample),record(5,0,sample),eof].join("\n"),ext,0xc200,sample);
    await check([record(0,0xffff,[4]),record(0,0xfffc,[1,2]),eof].join("\n"),ext,0xfffc,[1,2,0,4],1);
}
for(const [ext,text,message,line] of [
    ["bin",new Uint8Array(65537),"range"],["dmp",";comment","empty"],["dmp",Uint8Array.of(255),"utf8"],
    ["dmp","0100 00\n0100 11","overlap",2],["dmp","FFFF 1234","range",1],
    ["dmp","123:1234","address",1],["dmp","0000 00:GG","suffix",1],["dmp","0000 abc","data",1],
    ["dmp",eof,"address",1],["ihx","0000 10","record",1],["hex",":04C20000010203042D","checksum",1],
    ["hex",":03C200000102030430","length",1],["hex",record(0,1,[1]),"missingEnd"],
    ["ihx",record(0,0xffff,[1,2]),"range",1],["hex",eof+"\n"+eof,"afterEnd",2],
    ["hex",record(1,1),"control",1],["hex",record(4,0,[0,1]),"range",1],
    ["hex",record(6,0),"type",1],["hex",record(0,0,[1])+"\n"+record(0,0,[2]),"overlap",2]
])await assert.rejects(read(text,ext),e=>e.message===message && e.line===line);
const full=Buffer.from(Array.from({length:65536},(_,i)=>i&255));
const lines=[];
for(let i=0;i<full.length;i+=16)lines.push(record(0,i,full.subarray(i,i+16)));
await check([...lines,eof].join("\n"),"hex",0,full);
await check("0000 "+full.toString("hex"),"dmp",0,full);
console.log("Machine code files: BIN, DMP, HEX and IHX, 16-bit bounds, padding and validation OK");
