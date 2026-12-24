"use strict";

function recordingRoute(vendor,model,key){
    if(vendor==="casio"){
        if(!["save","save-a"].includes(key))return;
        return {model,kind:"basic",caption:key==="save"?"CASIO SAVE":"CASIO SAVE A"};
    }
    const [encoding,kind]=key.split("-");
    const formats=encoding==="old"?["OLD"]:kind==="bin"?["S1"]:["S1","S2"];
    const group=engines.sharp.capabilities.filter(s=>s.kind===kind && formats.includes(s.format) && s.directions.includes("decode"));
    const spec=group.find(s=>s.model===model) ?? group[0];
    if(spec)return {model:spec.model,kind,caption:"SHARP "+formats.join("/")+" "+kind.toUpperCase()};
}

function detectRecording({vendor,model,file,channel},receive,progress) {
    let scanner,current,stopped=false;
    function finish(data){
        if(stopped)return;
        stopped=true;
        scanner?.terminate();
        receive(data);
    }
    function fail(code){
        finish({event:"error",diagnostics:[{code}]});
    }
    function start(data){
        if(stopped || !scanner)return;
        if(data.totalFrames)return progress({...data,probing:true});
        scanner.terminate();
        scanner=null;
        if(data.code)return fail(data.code);
        if(data.vendor!==vendor)return fail("VENDOR_MISMATCH");
        if(data.key==="put")return fail("UNSUPPORTED_PUT");
        const route=recordingRoute(vendor,model,data.key);
        if(!route)return fail("UNSUPPORTED_TAPE");
        const {kind,caption}=route;
        progress({caption});
        current=requestJob(vendor,{op:"decode",kind,model:route.model,file,channel,detect:true},reply=>{
            if(reply.event==="result" && vendor==="casio"){
                reply.model=route.model;
                reply.models=engines.casio.capabilities.models.filter(m=>m.formats.includes(reply.format)).map(m=>m.id);
            }
            finish({...reply,kind,route:caption});
        },p=>{if(!stopped)progress({...p,caption})});
    }
    progress({probing:true});
    try{
        scanner=new Worker("prefix.mjs",{type:"module"});
        scanner.onmessage=({data})=>start(data);
        scanner.onerror=scanner.onmessageerror=()=>fail("WORKER_ERROR");
        scanner.postMessage({file,channel,vendor});
    }catch{queueMicrotask(()=>fail("WORKER_ERROR"))}
    function terminate(){
        stopped=true;
        scanner?.terminate();
        current?.terminate();
    }
    return {
        terminate,
        cancel(){
            if(stopped)return;
            terminate();
            receive({event:"cancelled"});
        }
    };
}

function needsLevels(data){
    const issue=data.diagnostics?.[0];
    return ["NO_SIGNAL","SYNCHRONIZATION_LOST","SIGNAL_DECODE","INVALID_FRAME",
        "INVALID_CASSETTE","CHECKSUM_MISMATCH","CHECKSUM_ERROR","MISSING_TERMINATOR",
        "INVALID_TERMINATOR"].includes(issue?.params?.cause || issue?.code);
}

// A failed meter must not hide the original diagnosis. Tear it down when the
// user cancels, changes files or switches the active model.
function inspectLevels(file,data,complete,progress){
    let worker,closed=false;
    function terminate(){ closed=true; worker?.terminate(); }
    function finish(metrics={}){
        if(closed)return;
        terminate();
        complete({...data,measured:true,levels:metrics.levels,
            diagnostics:metrics.invalidSample?[{code:"INVALID_SAMPLE"},...data.diagnostics]:data.diagnostics});
    }
    progress({measuring:true});
    try {
        worker=new Worker("levels.mjs",{type:"module"});
        worker.onmessage=({data:m})=>{
            if(closed)return;
            if(m.event==="progress")progress({...m,measuring:true});
            else finish(m);
        };
        worker.onerror=()=>finish();
        worker.postMessage({file});
    } catch { queueMicrotask(()=>finish()); }
    return {terminate,cancel(){terminate();complete({event:"cancelled"})}};
}
