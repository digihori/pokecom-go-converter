"use strict";
let sequence = 0;
function requestJob(vendor, fields, receive, progress=()=>{}) {
    const spec = engines[vendor];
    const worker = new Worker(vendor==="sharp"?"sharp-worker.mjs":"engine/casio/worker.mjs",{type:"module"});
    const versionId=String(++sequence);
    const jobId=String(++sequence);
    const base={jobId,vendor,api:"0.1"};
    let closed=false, checked=false;
    function terminate() {
        closed=true;
        worker.terminate();
    }
    function complete(message) {
        if (closed) return;
        terminate();
        receive(message);
    }
    function error(code) {
        complete({event:"error",diagnostics:[{code}]});
    }
    worker.onerror=()=>error("WORKER_ERROR");
    worker.onmessage=({data})=>{
        if (closed || data.jobId!==(checked?jobId:versionId)) return;
        if (data.vendor!==vendor || data.api!==base.api) return error("API_MISMATCH");
        if (!checked) {
            if (data.event!=="result" || data.version!==spec.version || data.sourceCommit!==spec.sourceCommit)
                return error("API_MISMATCH");
            checked=true;
            worker.postMessage({...fields,...base});
        } else if (data.event==="progress") progress(data);
        else complete(data);
    };
    worker.postMessage({...base,jobId:versionId,op:"getVersion"});
    return {terminate,cancel(){
        if (closed) return;
        if (checked) worker.postMessage({...base,op:"cancel"});
        complete({event:"cancelled"});
    }};
}
