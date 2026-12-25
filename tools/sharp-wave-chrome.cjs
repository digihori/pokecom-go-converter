// Run after sharp-wave-trial.mjs with Playwright and Chrome.
const {chromium}=require("playwright"),fs=require("node:fs");
const out="build/sharp-wave-trial/";
const rows=["chrome,variant,rate,section,rms,peak,over_1_pct,2k,4k,6k,10k"];
function measure(version,name,rate,samples){
    const n=rate/10;
    const offset=samples.findIndex((x,i)=>i>rate*3.9 && Math.abs(x)>0.08);
    if(offset<0 || samples.length<rate*4.8)throw Error("Missing audio");
    for(const section of ["leader","data"]){
        const start=section==="leader"?Math.round(rate*.5):Math.round(rate*4.35);
        const x=samples.slice(start,start+n);
        const amp=f=>{
            let a=0,b=0;
            x.forEach((v,i)=>{const phase=2*Math.PI*i*f/rate;a+=v*Math.cos(phase);b+=v*Math.sin(phase)});
            return 2*Math.hypot(a,b)/n;
        };
        const values=[Math.sqrt(x.reduce((sum,v)=>sum+v*v,0)/n),Math.max(...x.map(Math.abs)),
            x.filter(v=>Math.abs(v)>1).length*100/n,...[2000,4000,6000,10000].map(amp)];
        rows.push([version,name,rate,section,...values.map(v=>v.toFixed(4))].join(","));
    }
}
(async()=>{
 const browser=await chromium.launch({channel:"chrome",args:["--mute-audio","--autoplay-policy=no-user-gesture-required"]});
 try{
    const page=await browser.newPage();
    const files=["saved-8k","player-24k","square-48k","sine-48k"].map(name=>[name,fs.readFileSync(out+"pc-1401-basic-"+name+".wav").toString("base64")]);
    for(const rate of [48000,44100]){
        const result=await page.evaluate(async({rate,files})=>{
            const ctx=new AudioContext({sampleRate:rate});
            await ctx.resume();
            const result=await Promise.all(files.map(async([name,base64])=>{
                const a=new Audio(URL.createObjectURL(new Blob([Uint8Array.from(atob(base64),c=>c.charCodeAt(0))],{type:"audio/wav"})));
                const src=ctx.createMediaElementSource(a),proc=ctx.createScriptProcessor(2048,1,1),mute=ctx.createGain();
                mute.gain.value=0;
                src.connect(proc);proc.connect(mute).connect(ctx.destination);
                const samples=[];
                proc.onaudioprocess=e=>samples.push(...e.inputBuffer.getChannelData(0));
                const ended=new Promise((resolve,reject)=>{a.onended=resolve;a.onerror=()=>reject(Error(name))});
                await a.play();await ended;
                return [name,samples];
            }));
            await ctx.close();
            return result;
        },{rate,files});
        for(const [name,data] of result)measure(browser.version(),name,rate,data);
    }
    fs.writeFileSync(out+"chrome.csv",rows.join("\n")+"\n");
    console.log(rows.join("\n"));
 }finally{await browser.close()}
})();
