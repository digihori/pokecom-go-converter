// Test-only, synthetic ROM. Match test-sharp120.cjs without a recording-sized allocation.
function highRateFixture(wav,rate,noisy=false) {
    if (![44100,48000].includes(rate)) throw Error("rate");
    const pcm=new Uint8Array(wav,44,new DataView(wav).getUint32(40,true));
    const total=7200*rate, start=4500*rate+137, count=Math.floor(pcm.length*rate/8000);
    const header=new Uint8Array(54), v=new DataView(header.buffer);
    const tag=(offset,s)=>header.set(Array.from(s,c=>c.charCodeAt(0)),offset);
    tag(0,"RIFF"); v.setUint32(4,total*4+46,true); tag(8,"WAVEJUNK");
    v.setUint32(16,1,true); tag(22,"fmt "); v.setUint32(26,16,true);
    v.setUint16(30,1,true); v.setUint16(32,2,true); v.setUint32(34,rate,true);
    v.setUint32(38,rate*4,true); v.setUint16(42,4,true); v.setUint16(44,16,true);
    tag(46,"data"); v.setUint32(50,total*4,true);
    // Deterministic low-level noise on the selected right channel. Reuse bounded
    // Blob parts on mobile. Every distinct part starts at the same seed.
    function part(bytes) {
        if(noisy){
            const view=new DataView(bytes.buffer);
            let seed=42;
            for(let j=2;j<bytes.length;j+=4){
                seed=(Math.imul(seed,1664525)+1013904223)>>>0;
                const v=view.getInt16(j,true)+(seed>>>24)-128;
                view.setInt16(j,Math.max(-32768,Math.min(32767,v)),true);
            }
        }
        return new Blob([bytes]);
    }
    const zero=part(new Uint8Array(4*1024*1024));
    function silence(n) {
        const bytes=n*4;
        return new Blob([...Array(Math.floor(bytes/zero.size)).fill(zero),zero.slice(0,bytes%zero.size)]);
    }
    const parts=[header,silence(start)];
    function expand(from,to) {
        const bytes=new Uint8Array(4*(to-from));
        for(let i=from;i<to;i++) bytes[4*(i-from)+3]=pcm[Math.floor(i*8000/rate)]^128;
        return part(bytes);
    }
    // The synthetic byte pattern repeats after 32 complete 120+1 transfer blocks.
    // Check the actual waveform before reusing any block. At 44.1 kHz five phases occur.
    const prefix=32768+19*256, period=32*121*256;
    const at=i=>Math.ceil(i*rate/8000);
    if (pcm.length!==16955392) throw Error("Unexpected encoder length");
    parts.push(expand(0,at(prefix)));
    const cache=new Map();
    let pos=prefix;
    while(pos+period<=pcm.length-3*256) {
        for(let j=0;j<period;j++) if(pcm[pos+j]!==pcm[prefix+j]) throw Error("Pattern mismatch");
        const phase=(pos*rate)%8000;
        if(!cache.has(phase)) cache.set(phase,expand(at(pos),at(pos+period)));
        parts.push(cache.get(phase));
        pos+=period;
    }
    parts.push(expand(at(pos),count),silence(total-start-count));
    const f=new File(parts,"sharp120-"+rate+".wav",{type:"audio/wav"});
    if(f.size!==54+total*4) throw Error("Length mismatch");
    return f;
}
