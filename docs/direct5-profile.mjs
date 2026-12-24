// Test-only Worker. Same File reader and unmodified SHARP engine as the local site.
import "./engine/sharp/kotlin-kotlin-stdlib.js";
import "./engine/sharp/sharp-s1.js";
import "./engine/sharp/sharp.js";
import {wave,slices} from "./wave.mjs";

self.onmessage=async ({data:{file,noisy}})=>{
    try {
        const pcm=await wave(file);
        const {sampleRate:rate,totalFrames,blockAlign}=pcm.fmt;
        const mod=new WebAssembly.Module(Uint8Array.from(atob("__DIRECT_WASM__"),c=>c.charCodeAt(0)));
        const api=new WebAssembly.Instance(mod).exports;
        const dst=new Int8Array(api.memory.buffer,api.inputPtr(),262144);
        const blocks=[];
        for(let i=0;i<16;i++)blocks.push(await pcm.read(i*65536,65536));
        let idx=0;
        dst.set(blocks[0]);
        const modesBench={
          copy:i=>dst.set(blocks[i].subarray(0,262144)),
          scan:i=>{if(api.push(rate,2,1,idx,65536))throw Error();idx+=65536},

        };
        for(const [name,fn] of Object.entries(modesBench)){
            const times=[];
            for(let k=0;k<4;k++){
                const t=performance.now();
                for(let j=0;j<128;j++)fn(j&15);
                times.push(performance.now()-t);
            }
            postMessage({event:"bench-"+name,times,frames:128*65536});
        }
        for(let i=0;i<16;i++)blocks[i]=await pcm.read(4500*rate+137+i*65536,65536);
        const times=[];
        for(let j=0;j<4;j++){
            const instances=Array.from({length:8},()=>{
                const a=new WebAssembly.Instance(mod).exports;
                return [a,new Int8Array(a.memory.buffer,a.inputPtr(),262144)];
            });
            const t=performance.now();
            for(const [a,d] of instances)for(let i=0;i<16;i++){
                d.set(blocks[i]);
                if(a.push(rate,2,1,i*65536,65536))throw Error();
            }
            times.push(performance.now()-t);
        }
        postMessage({event:"bench-signalCopy",times,frames:128*65536});
        const begin=performance.now();
        let frames=0, chunks=0;
        for(const [first,n] of slices(totalFrames,blockAlign,262144)){
            const bytes=await pcm.read(first,n);
            frames+=bytes.byteLength/blockAlign;
            bytes.buffer.transfer?.(0);
            chunks++;
        }
        if(frames!==totalFrames) throw Error("Short read");
        postMessage({event:"read",frames,chunks,elapsed:Math.round(performance.now()-begin)});
        // These are prefixes, so do not call finish or claim a successful BIN.
        const modes=noisy ? ["background","noise"] : ["silence","signal","noise"];
        for(const mode of modes){
            const signal=mode==="signal" || mode==="noise";
            let seed=42;
            const count=rate*24;
            const decoder=new SharpConverter.BinStream("pc-1360k",rate,2,16,count,1);
            let readMs=0,feedMs=0;
            for(const [i,n] of slices(count,4)){
                const t=performance.now();
                const bytes=await pcm.read((signal?4500*rate+137:0)+i,n);
                readMs+=performance.now()-t;
                // Non-repeating low-level noise on the selected channel.
                // Generate it outside both timed regions.
                if(!noisy && mode==="noise"){
                    const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
                    for(let j=2;j<bytes.length;j+=4){
                        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
                        const x=v.getInt16(j,true)+(seed>>>24)-128;
                        v.setInt16(j,Math.max(-32768,Math.min(32767,x)),true);
                    }
                }
                const u=performance.now();
                decoder.feed(bytes,i);
                feedMs+=performance.now()-u;

                bytes.buffer.transfer?.(0);
                if(decoder.errorFrame!=null) throw Error("Decoder failure");
            }
            decoder.cancel();
            postMessage({event:mode,accelerated:decoder.accelerated,direct:decoder.direct,frames:count,readMs:Math.round(readMs),feedMs:Math.round(feedMs)});
        }
        // Same 24 s of silence at the FIR output rate. No resampling.
        const count=16000*24;
        const decoder=new SharpConverter.BinStream("pc-1360k",16000,2,16,count,1);
        let feedMs=0;
        for(const [i,n] of slices(count,4)){
            const bytes=new Int8Array(n*4);
            const t=performance.now();
            decoder.feed(bytes,i);
            feedMs+=performance.now()-t;
        }
        decoder.cancel();
        postMessage({event:"control",frames:count,feedMs:Math.round(feedMs)});
        postMessage({event:"profile-done"});
    } catch {postMessage({event:"profile-error"})}
};
