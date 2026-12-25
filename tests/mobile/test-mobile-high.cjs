const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {resolve}=require('node:path');
const {highRateFixture}=vm.runInNewContext(fs.readFileSync(__dirname+'/mobile-high.js','utf8')+'\n({highRateFixture})',{File,Blob});
const engine=require(resolve('build/local/engine/sharp/sharp-s1.js'));
async function test(){
    const wav=engine.encodeBin('pc-1360k','ROM',0,Int8Array.from({length:65536},(_,i)=>i*73+128)).buffer;
    const pcm=new Uint8Array(wav,44);
    for(const rate of [48000,44100]){
        const noisy=process.env.TEST_NOISE==="1";
        const file=highRateFixture(wav,rate,noisy);
        const start=4500*rate+137, end=start+Math.floor(pcm.length*rate/8000);
        assert.equal(file.size,54+rate*7200*4);
        // Independently enumerate every boundary where the synthetic noise restarts.
        const reset=new Set();
        for(let i=0;i<start;i+=1048576) reset.add(i);
        reset.add(start);
        for(let j=32768+19*256;j<=pcm.length-768;j+=32*121*256)
            reset.add(start+Math.ceil(j*rate/8000));
        for(let i=end;i<rate*7200;i+=1048576) reset.add(i);
        let state=42;
        const expected=Buffer.alloc(4*65536);
        for(let i=0;i<rate*7200;i+=65536){
            const n=Math.min(65536,rate*7200-i);
            expected.fill(0);
            for(let j=Math.max(0,start-i);j<Math.min(n,end-i);j++)
                expected[4*j+3]=pcm[Math.floor((i+j-start)*8000/rate)]^128;
            if(noisy) for(let j=0;j<n;j++){
                if(reset.has(i+j)) state=42;
                state=(state*1664525+1013904223)>>>0;
                const sample=expected.readInt16LE(4*j+2)+(state>>>24)-128;
                expected.writeInt16LE(Math.min(32767,Math.max(-32768,sample)),4*j+2);
            }
            const actual=Buffer.from(await file.slice(54+4*i,54+4*(i+n)).arrayBuffer());
            assert(actual.equals(expected.subarray(0,4*n)),"PCM mismatch at "+i);
        }
        console.log(rate,file.size,"all PCM bytes match");
    }
}
test().catch(e=>{console.error(e);process.exitCode=1});
