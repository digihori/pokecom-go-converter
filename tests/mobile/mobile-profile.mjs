// Test-only Worker. Same File reader and unmodified SHARP engine as the local site.
import "./engine/sharp/kotlin-kotlin-stdlib.js";
import "./engine/sharp/sharp-s1.js";
import "./engine/sharp/sharp.js";
import {wave,slices} from "./wave.mjs";

self.onmessage=async ({data:{file,noisy}})=>{
    try {
        const pcm=await wave(file);
        const {sampleRate:rate,totalFrames,blockAlign}=pcm.fmt;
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
            postMessage({event:mode,accelerated:decoder.accelerated,frames:count,readMs:Math.round(readMs),feedMs:Math.round(feedMs)});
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
