import {wave,slices} from "./wave.mjs";

// Run once after failed detection. No PCM or user file contents leave this Worker.
export async function measure(file,progress){
    const {fmt,read}=await wave(file);
    const {channels,bits,encoding,totalFrames,blockAlign}=fmt;
    if(![8,16,24,32].includes(bits) || (encoding==="float" && bits!==32)) return {};
    const scale=2**(bits-1);
    const stats=Array.from({length:channels},()=>({min:Infinity,max:-Infinity,rails:0,run:0}));
    const sample=encoding==="float"?(v,i)=>v.getFloat32(i,true):
        bits===8?(v,i)=>(v.getUint8(i)-128)/128:
        bits===16?(v,i)=>v.getInt16(i,true)/scale:
        bits===24?(v,i)=>(v.getUint16(i,true)+v.getInt8(i+2)*65536)/scale:
        (v,i)=>v.getInt32(i,true)/scale;
    const high=encoding==="float"?1:1-1/scale;
    let last=-Infinity;
    for(const [first,n] of slices(totalFrames,blockAlign)){
        const bytes=await read(first,n);
        const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
        for(let c=0;c<channels;c++){
            const s=stats[c];
            for(let i=c*bits/8;i<bytes.length;i+=blockAlign){
                const x=sample(view,i);
                if(!Number.isFinite(x))return {invalidSample:true,fmt};
                s.min=Math.min(s.min,x);
                s.max=Math.max(s.max,x);
                s.run=x>=high?Math.max(0,s.run)+1:x<=-1?Math.min(0,s.run)-1:0;
                s.rails=Math.max(s.rails,Math.abs(s.run));
            }
        }
        bytes.buffer.transfer?.(0);
        if(performance.now()-last>100){
            progress({processedFrames:first+n,totalFrames});
            last=performance.now();
        }
    }
    return {fmt,levels:stats.map(s=>({peak:Math.max(-s.min,s.max),flat:s.min===s.max,rails:s.rails}))};
}
if(typeof self!=="undefined" && typeof document==="undefined"){
    self.onmessage=async ({data})=>{
        try {
            const metrics=await measure(data.file,p=>self.postMessage({event:"progress",...p}));
            self.postMessage({event:"result",...metrics});
        } catch { self.postMessage({event:"error"}); }
    };
}
