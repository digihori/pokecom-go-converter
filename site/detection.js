"use strict";

// Try the current settings first. One OLD or S1/S2 stream can validate all
// BASIC dialects using that physical encoding. BIN has its own signal path.
function detectionPlan(vendor,model,kind) {
    const specs=engines.sharp.capabilities;
    const routes=[
        {vendor:"casio",kind:"basic",model:vendor==="casio"?model:engines.casio.capabilities.models[0].id,caption:"CASIO"},
    ];
    for(const [type,formats] of [["basic",["OLD"]],["basic",["S1","S2"]],["bin",["S1"]],["bin",["OLD"]]]){
        const group=specs.filter(s=>s.kind===type && formats.includes(s.format) && s.directions.includes("decode"));
        if(!group.length) continue;
        const spec=group.find(s=>s.model===model) ?? group[0];
        routes.push({vendor:"sharp",model:spec.model,kind:type,caption:"SHARP "+formats.join("/")+" "+type.toUpperCase()});
    }
    const priority=r=>r.vendor!==vendor?2:r.kind===kind && r.model===model?0:1;
    return routes.sort((a,b)=>priority(a)-priority(b));
}

function detectRecording(settings,receive,progress) {
    const {vendor,model,kind,file,channel}=settings;
    const plan=detectionPlan(vendor,model,kind);
    const failures=[];
    let current,stopped=false;
    function attempt(i) {
        const route=plan[i];
        const info={attempt:i+1,attempts:plan.length,caption:route.caption};
        progress(info);
        current=requestJob(route.vendor,{op:"decode",kind:route.kind,model:route.model,file,channel,detect:true},data=>{
            if (stopped) return;
            if (data.event==="result") {
                if (route.vendor==="casio") {
                    data.model=route.model;
                    data.models=engines.casio.capabilities.models.filter(m=>m.formats.includes(data.format)).map(m=>m.id);
                }
                receive({...data,kind:route.kind});
                return;
            }
            const code=issueCode(data);
            if (data.event==="cancelled" || ["API_MISMATCH","WORKER_ERROR","READ_ERROR","INVALID_LENGTH","INVALID_CHANNEL"].includes(code))
                return receive(data);
            failures.push({...data,route:route.caption});
            if(i+1===plan.length) return receive(detectionFailure(failures));
            attempt(i+1);
        },p=>{if(!stopped)progress({...p,...info})});
    }
    attempt(0);
    return {
        terminate(){stopped=true;current.terminate()},
        cancel(){current.cancel()}
    };
}

function issueCode(data){
    const issue=data.diagnostics?.[0];
    return issue?.params?.cause || issue?.code;
}

function detectionFailure(failures){
    // A signal position, block number or sync failure alone says nothing
    // about the vendor. Prefer only unambiguous transfer-level evidence.
    const matches=failures.filter(f=>{
        if(f.vendor==="casio") return ["SAVE","SAVE A","PUT"].includes(f.format);
        return f.vendor==="sharp" && ["CHECKSUM_ERROR","CHECKSUM_MISMATCH",
            "MISSING_TERMINATOR","PROTECTED_BASIC","BASIC_ROUND_TRIP_MISMATCH"].includes(issueCode(f));
    });
    if(matches.length===1){
        const match=matches[0];
        const route=match.vendor==="casio"?"CASIO "+match.format:match.route;
        return {...match,route,failures};
    }
    const code=issueCode(failures[0]);
    if(["TRUNCATED_INPUT","UNSUPPORTED_FORMAT","UNSUPPORTED_PCM","INVALID_SAMPLE","LIMIT_EXCEEDED"].includes(code)
        && failures.every(f=>issueCode(f)===code))
        return {event:"error",diagnostics:[{code}],failures};
    return {event:"error",undetected:true,diagnostics:[],failures};
}

function needsLevels(data){
    if(data.undetected) return data.failures.some(needsLevels);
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
