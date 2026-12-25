// Fixed raw test vectors from PCWAV::Binary::OldEncode, body 00..n-1.
const vectors={
    7:"6200000064635564f5b300000060fff900062400102030405060",
    8:"6200000064635564f5b300000060fff80007240010203040506070c1",
    "8-zero-reserved":"6200000064635564f5b300000000fff80007c30010203040506070c1",
    81:"6200000064635564f5b300000060ffaf0050240010203040506070c18090a0b0c0d0e0f0870111213141516171c98191a1b1c1d1e1f1000212223242526272c28292a2b2c2d2e2f2890313233343536373cc8393a3b3c3d3e3f3140414243444546474d78494a4b4c4d4e4f49f05"
};
module.exports=function fixture(n,{tail="",cut=0,flip,lead=0,stereo=false}={}){
    const raw=Buffer.from(vectors[n].slice(0,vectors[n].length-2*cut)+tail,"hex");
    if(flip!==undefined) raw[flip]^=1;
    const header=Buffer.from(require("../../build/local/engine/sharp/sharp-s1.js").encodeBasic("pc-1245","","10 END").slice(0,44));
    const channels=stereo?2:1;
    const pcm=Buffer.alloc((lead+16384+304*raw.length+512)*channels,128);
    let i=lead*channels+channels-1;
    function unit(one){
        for(let k=0;k<16;k++,i+=channels) pcm[i]=k&(one?1:2)?0:255;
    }
    for(let k=0;k<1024;k++) unit(true);
    for(const byte of raw)for(const shift of [0,4]){
        unit(false);
        for(let bit=0;bit<4;bit++) unit(byte&(1<<(bit+shift)));
        for(let k=0;k<(shift?5:4);k++) unit(true);
    }
    header.writeUInt32LE(pcm.length+36,4);
    header.writeUInt16LE(channels,22);
    header.writeUInt32LE(8000*channels,28);
    header.writeUInt16LE(channels,32);
    header.writeUInt32LE(pcm.length,40);
    return Buffer.concat([header,pcm]);
};
