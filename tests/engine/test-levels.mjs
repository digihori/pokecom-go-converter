import {measure} from "../../site/levels.mjs";
import assert from "node:assert/strict";
const frames=131071;
for(const bits of [8,16,24,32,"float"]){
    const width=bits==="float"?4:bits/8;
    const data=Buffer.alloc(44+frames*width*2);
    data.write("RIFF");data.writeUInt32LE(data.length-8,4);
    data.write("WAVEfmt ",8);data.writeUInt32LE(16,16);
    data.writeUInt16LE(bits==="float"?3:1,20);
    data.writeUInt16LE(2,22);data.writeUInt32LE(48000,24);
    data.writeUInt32LE(48000*width*2,28);data.writeUInt16LE(width*2,32);
    data.writeUInt16LE(width*8,34);data.write("data",36);data.writeUInt32LE(data.length-44,40);
    if(bits===8)data.fill(128,44);
    function put(frame,channel,x){
        const at=44+(2*frame+channel)*width;
        if(bits==="float") data.writeFloatLE(x,at);
        else if(bits===8)data[at]=128+x*128;
        else data.writeIntLE(x*2**(bits-1),at,width);
    }
    put(0,0,1/128);
    for(let i=65535;i<65538;i++)put(i,1,-1);
    const {levels}=await measure(new Blob([data]),()=>{});
    assert.deepEqual(levels,[{peak:1/128,flat:false,rails:0},{peak:1,flat:false,rails:3}]);
    if(bits==="float"){
        put(42,0,NaN);
        assert((await measure(new Blob([data]),()=>{})).invalidSample);
    }
}
console.log("Stereo PCM 8/16/24/32 and float, split full-scale runs, invalid samples OK");
