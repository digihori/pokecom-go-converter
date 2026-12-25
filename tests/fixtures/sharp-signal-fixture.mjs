import assert from "node:assert/strict";
// Generated S1 8 kHz, unsigned 8-bit PCM with a canonical 44-byte header.
// Each raw byte spans sixteen 16-sample units after the 32768-sample leader.
export function fixture(api,model){
    const lead=137;
    const body=n=>Int8Array.from({length:n},(_,i)=>i*73+128);
    const size=n=>19+n+Math.floor((n-1)/120)+3;
    const start=i=>32768+256*i;
    function sample(n,rate,damage){
        const src=api.encodeBin(model,"ROM",65536-n,body(n)).slice(44);
        assert.equal(src.length,start(size(n)));
        if(typeof damage==="number"){
            const p=start(damage)+16;
            const wasOne=src[p]!==src[p+1];
            for(let j=0;j<16;j++)src[p+j]=(wasOne?j>>1:j)&1?0:-1;
        }
        const end=damage==="cut"?src.length-3*256:src.length;
        const pcm=new Int16Array(lead+Math.ceil(end*rate/8000)+4096);
        for(let i=lead;i<pcm.length-4096;i++)pcm[i]=src[Math.floor((i-lead)*8000/rate)]?15000:-15000;
        return new Int8Array(pcm.buffer);
    }
    function file(pcm,rate,channels=1){
        if(channels===2){
            const stereo=new Int8Array(pcm.length*2);
            for(let i=0;i<pcm.length;i+=2)stereo.set(pcm.subarray(i,i+2),2*i+2);
            pcm=stereo;
        }
        const h=Buffer.from(api.encodeBin(model,"ROM",0,body(1)).slice(0,44));
        h.writeUInt32LE(pcm.length+36,4);h.writeUInt32LE(rate,24);
        h.writeUInt16LE(channels,22);h.writeUInt32LE(rate*2*channels,28);h.writeUInt16LE(2*channels,32);h.writeUInt16LE(16,34);
        h.writeUInt32LE(pcm.length,40);
        return new File([h,pcm],"sample.wav");
    }
    return {lead,body,size,start,sample,file};
}
