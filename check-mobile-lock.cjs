// Read a private server log on stdin. Do not copy the URL or device identifiers.
const fs=require('node:fs');
const lines=fs.readFileSync(0,'utf8').split('\n');
const rows=lines.flatMap(line=>{
    const i=line.indexOf(' {"event":');
    return i<0?[]:[JSON.parse(line.slice(i+1))];
});
const start=rows.findLastIndex(e=>e.event==="lock-start");
function stop(message){console.error(message);process.exit(1)}
if(start<0) stop("No lock-start");
const events=rows.slice(start);
if(events.some(e=>["loaded","reloaded","pagehide","start","FAIL","error"].includes(e.event))) stop("New page, restart or failure");
if(events.some(e=>e.pass!==events[0].pass)) stop("Run changed");
events.sort((a,b)=>a.ms-b.ms);
const rate=events[0].rate??8000;
if(![8000,44100,48000].includes(rate)||events.some(e=>(e.rate??8000)!==rate)) stop("Unexpected sample rate");
const frames=rate*7200;
const hidden=events.find(e=>e.event==="hidden" && e.hidden && e.frames>0 && e.frames<frames);
if(!hidden) stop("No in-progress hide");
const visible=events.find(e=>e.event==="visible" && !e.hidden && e.ms>hidden.ms);
if(!visible) stop("No return");
const pass=events.find(e=>e.event==="PASS" && e.ms>=hidden.ms && e.frames===frames && e.size===65536);
if(!pass) stop("Missing full BIN match");
const active=events.filter(e=>e.ms<=pass.ms && e.event!=="lock-start");
if(active.some((e,i)=>i>0 && e.frames<active[i-1].frames)) stop("Progress regressed");
console.log("event,elapsed_ms,processed_frames,hidden");
for(const e of events) console.log([e.event,e.ms,e.frames,e.hidden].join(","));
console.error("Visibility interval ms:",visible.ms-hidden.ms,"Full match ms:",pass.ms);
