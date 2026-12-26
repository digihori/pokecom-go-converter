import "./engine/sharp/kotlin-kotlin-stdlib.js";
import "./engine/sharp/sharp-s1.js";
import "./engine/sharp/sharp.js";
import {oldBinModel,sharpCapabilities,sharpWav} from "./sharp-output.mjs";
import {wave, slices} from "./wave.mjs";

const engine = globalThis.SharpConverter;
const version = engine.getVersion();
const capabilities = sharpCapabilities(engine.capabilities());
const fail = code => {throw Object.assign(Error(code),{diagnostic:code})};
let active;

// Only high-rate S1 BIN needs a Wasm availability check here.
// Fall back on compilation failure only, never on a signal error.
function binStream(model,rate,channels,bits,frames,channel) {
    const args=[model,rate,channels,bits,frames,channel];
    if (model===oldBinModel || (rate!==44100 && rate!==48000)) return new engine.BinStream(...args);
    if (bits===16 && typeof WebAssembly!=="undefined" && typeof atob==="function") {
        try { return new engine.BinStream(...args); }
        catch (error) {
            if (!(error instanceof WebAssembly.CompileError)) throw error;
        }
    }
    return new globalThis["sharp-s1"].BinStream(...args);
}

async function decodeBinTrack(model,pcm,signal,progress,channel) {
    const {sampleRate,channels,bits,totalFrames,blockAlign}=pcm.fmt;
    const decoder = binStream(model,sampleRate,channels,bits,totalFrames,channel);
    try {
        // The accelerated 16-bit path stages at most 65536 frames internally.
        // Batch four consecutive reads, still at most 1 MiB of stereo input.
        const limit=decoder.accelerated ? 262144 : 65536;
        const ranges=slices(totalFrames,blockAlign,limit);
        let part=ranges.next(), pending;
        while (!part.done) {
            const [first,n]=part.value;
            const bytes=await (pending ?? pcm.read(first,n));
            signal.throwIfAborted();
            part=ranges.next();
            // Only one extra owned slice. Observe rejection even when feed
            // fails or cancellation prevents consuming the next promise.
            if (decoder.direct && !part.done) {
                pending=pcm.read(...part.value);
                pending.catch(()=>{});
            }
            decoder.feed(bytes,first);
            // feed is synchronous and read returns an owned slice. Release its storage
            // without waiting for GC on browsers supporting ArrayBuffer transfer.
            bytes.buffer.transfer?.(0);
            progress({processedFrames:first+n,totalFrames,channel});
            signal.throwIfAborted();
            if (decoder.errorFrame!=null) break;
        }
        const bin=decoder.finish();
        return {kind:"bin",bytes:bin.bytes.buffer,meta:{name:bin.name,startAddress:bin.startAddress,
            endAddress:bin.endAddress,size:bin.bytes.length,channel,pcm:pcm.fmt}};
    } catch(e) {
        if (signal.aborted || e.diagnostic) throw e;
        // Preserve the transfer diagnosis and its position for this channel.
        const cause=e.message?.match(/^TRANSFER_DECODE (CHECKSUM_MISMATCH|MISSING_TERMINATOR|TRUNCATED_INPUT|TRAILING_DATA|INVALID_HEADER)\b/)?.[1];
        throw {message:cause ?? e.message,frameOffset:decoder.errorFrame,sampleRate,channel,transferError:Boolean(cause)};
    } finally {decoder.cancel()}
}

async function decodeBin(job,format,pcm,signal,progress) {
    const {channels,totalFrames}=pcm.fmt;
    if (totalFrames>0x7fffffff) fail("LIMIT_EXCEEDED");
    const model=format==="OLD"?oldBinModel:job.model;
    const tracks=job.channel==="auto" || job.channel==null ? (channels===2?[0,1]:[0]) : [job.channel];
    let firstError;
    for (const channel of tracks) {
        if (!Number.isInteger(channel) || channel<0 || channel>=channels) fail("INVALID_INPUT");
        const decode=(input,report)=>decodeBinTrack(model,input,signal,report,channel);
        try {
            return await (format==="OLD" ? decodeOld(decode,pcm,signal,progress) : decode(pcm,progress));
        } catch(e) {
            if (signal.aborted || e.diagnostic) throw e;
            if (!firstError || (e.transferError && firstError.message==="SYNCHRONIZATION_LOST"))
                firstError=e;
        }
    }
    throw firstError;
}

async function decodeBasic(job,pcm,signal,progress) {
    const {sampleRate,channels,bits,totalFrames,blockAlign}=pcm.fmt;
    if (totalFrames>0x7fffffff) fail("LIMIT_EXCEEDED");
    // Preserve the legacy stereo mix unless a specific track was requested.
    const channel=job.channel==="auto" || job.channel==null ? null : job.channel;
    if (channel!==null && (!Number.isInteger(channel) || channel<0 || channel>=channels))
        fail("INVALID_INPUT");
    const decoder=new engine.BasicStream(job.model,sampleRate,channels,bits,totalFrames,channel);
    try {
        for (const [first,n] of slices(totalFrames,blockAlign)) {
            const bytes=await pcm.read(first,n);
            signal.throwIfAborted();
            decoder.feed(bytes,first);
            bytes.buffer.transfer?.(0);
            progress({processedFrames:first+n,totalFrames,channel});
            signal.throwIfAborted();
            if (decoder.errorFrame!=null) break;
        }
        if (job.detect) {
            const type=decoder.finishSignal();
            if ([0x12,0x17,0x37].includes(type)) fail("PROTECTED_BASIC");
            const format=({2:"OLD",7:"S1",39:"S2"})[type];
            if (!format) fail("UNSUPPORTED_FORMAT");
            // A matching header alone does not validate a tape. Check the payload,
            // token table and round trip of each model against this one transfer.
            const candidates=[];
            let firstError;
            for (const spec of capabilities) {
                if (spec.kind!=="basic" || spec.format!==format) continue;
                try {
                    const tape=decoder.interpret(spec.model);
                    candidates.push({model:spec.model,text:tape.text,name:tape.name,size:tape.size});
                } catch (e) { firstError ??= e; }
            }
            if (!candidates.length) throw firstError ?? Error("UNSUPPORTED_FORMAT");
            const selected=candidates.find(c=>c.model===job.model) ?? candidates[0];
            return {format,kind:"basic",model:selected.model,text:selected.text,
                models:candidates.map(c=>c.model), interpretations:candidates,
                meta:{name:selected.name,size:selected.size,channel,pcm:pcm.fmt}};
        }
        const tape=decoder.finish();
        return {kind:"basic",text:tape.text,meta:{name:tape.name,size:tape.size,channel,pcm:pcm.fmt}};
    } catch (error) {
        if (decoder.errorFrame!=null && !signal.aborted)
            throw {message:error.message,frameOffset:decoder.errorFrame,sampleRate};
        throw error;
    } finally { decoder.cancel(); }
}

async function decodeOld(decode,pcm,signal,progress) {
    try {
        return await decode(pcm,progress);
    } catch(error) {
        const end=error.frameOffset;
        if (error.message==="SIGNAL_DECODE SYNCHRONIZATION_LOST" &&
            Number.isInteger(end) && end>0 && end<pcm.fmt.totalFrames) {
            // At EOF a fade can look like the start of another byte. Replay
            // up to that byte and run the same payload validation.
            try {
                return await decode({...pcm,fmt:{...pcm.fmt,totalFrames:end}},()=>{});
            } catch {
                signal.throwIfAborted();
            }
        }
        throw error;
    }
}

// A clean 48 kHz Web export ends on a six-frame boundary. An editor
// prepending silence can shift the decoder's sampling phase. Only trim
// confirmed leading silence, never add samples to a potentially cut tail.
async function outputPhase(pcm){
    const {sampleRate,bits,channels,totalFrames}=pcm.fmt;
    const offset=totalFrames%6;
    if(sampleRate!==48000 || bits!==8 || channels!==1 || !offset || totalFrames<12)return 0;
    const head=await pcm.read(0,offset);
    if(!head.every(v=>v===-128))return 0;
    const tail=await pcm.read(totalFrames-12,12);
    return tail.every((v,i)=>v===(i<6?-26:26))?offset:0;
}

async function execute(job,signal,progress) {
    const {op,model,kind,name,startAddress}=job;
    if (job.api!==version.api || job.vendor!==version.vendor) fail("API_MISMATCH");
    if (op==="getVersion") return version;
    if (op==="capabilities") return {capabilities};
    const spec=capabilities.find(c=>c.model===model && c.kind===kind);
    if (!spec || (job.format && job.format!==spec.format)) fail("UNSUPPORTED_FORMAT");
    const format=spec.format;
    if (op==="encode" || op==="validate") {
        if (!spec.directions.includes("encode")) fail("UNSUPPORTED_OPERATION");
        const bin=kind==="bin";
        if(typeof name!=="string" || name.length>7 || !(bin || format==="OLD"?/^[A-Z0-9]*$/:/^[ -~]*$/).test(name))
            fail("INVALID_NAME");
        if(bin && (!(job.bytes instanceof ArrayBuffer) || !job.bytes.byteLength || !Number.isInteger(startAddress) ||
            startAddress<0 || startAddress+job.bytes.byteLength>65536)) fail("ADDRESS_RANGE");
        if(!bin && (typeof job.text!=="string" || !job.text.trim() || job.text.length>65536)) fail("INVALID_INPUT");
        const wav=bin ? engine.encodeBin(format==="OLD"?oldBinModel:model,name,startAddress,new Int8Array(job.bytes)) :
            engine.encodeBasic(model,name,job.text);
        const meta=bin?{name,startAddress,endAddress:startAddress+job.bytes.byteLength-1,size:job.bytes.byteLength}:{name};
        return {format,meta,...(op==="encode"?{kind:"wav",bytes:sharpWav(wav)}:{})};
    }
    if (!["decode","analyze"].includes(op)) fail("UNSUPPORTED_OPERATION");
    const pcm=await wave(job.file,signal);
    const {encoding,sampleRate,bits}=pcm.fmt;
    if(job.channel===1 && pcm.fmt.channels===1) fail("INVALID_CHANNEL");
    if (encoding!=="pcm" || ![8,16].includes(bits) || ![8000,16000,24000,32000,44100,48000].includes(sampleRate))
        fail("UNSUPPORTED_PCM");
    const offset=await outputPhase(pcm);
    const input=offset ? {
        fmt:{...pcm.fmt,totalFrames:pcm.fmt.totalFrames-offset},
        read:(first,n)=>pcm.read(first+offset,n)
    } : pcm;
    const report=offset ? p=>progress({...p,processedFrames:p.processedFrames+offset,totalFrames:pcm.fmt.totalFrames}) : progress;
    let result;
    try {
        if (kind==="bin") {
            result=await decodeBin(job,format,input,signal,report);
        } else if (format==="OLD") {
            result=await decodeOld((pcm,progress)=>decodeBasic(job,pcm,signal,progress),input,signal,report);
        } else {
            result=await decodeBasic(job,input,signal,report);
        }
    } catch(error) {
        if(offset && Number.isInteger(error.frameOffset))error.frameOffset+=offset;
        throw error;
    }
    result.meta.pcm=pcm.fmt;
    if (job.detect && kind==="bin") {
        result.models=capabilities.filter(c=>c.kind==="bin" && c.format===format).map(c=>c.model);
        result.model=model;
    }
    if (op==="analyze") {
        const detected=result.format ?? format;
        return {format:detected,candidates:[detected],meta:result.meta,
            ...(job.detect?{models:result.models,model:result.model}:{})};
    }
    return {format,...result};
}

// Preserve the stage code for API 0.1 clients. Extract only structured facts,
// never the full exception (which can contain the user's source).
function issue(error){
    const message=error.message||"";
    const code=error.diagnostic || message.match(/^[A-Z][A-Z_]+\b/)?.[0] || "INVALID_INPUT";
    const params={sampleRate:error.sampleRate,channel:error.channel};
    const cause=message.match(/^(?:TRANSFER_DECODE|SIGNAL_DECODE) ([A-Z_]+)\b/)?.[1];
    if(cause)params.cause=cause==="CHECKSUM_MISMATCH"?"CHECKSUM_ERROR":cause;
    if(code==="BASIC_COMPILE_ERROR"){
        const position=message.match(/line=(\d+), column=(\d+), message=(.*)/);
        if(position){
            params.row=Number(position[1]);
            params.column=Number(position[2]);
            const detail=position[3];
            const max=detail.match(/^BASIC line number must be between 1 and (\d+)/);
            if(max)params.maxLine=Number(max[1]);
            else if(detail.startsWith("BASIC line must start"))params.reason="LINE_REQUIRED";
            else if(detail.startsWith("Line number must be followed"))params.reason="LINE_SPACE";
            else if(detail.startsWith("Invalid BASIC line number"))params.reason="LINE_NUMBER";
            else if(detail.startsWith("Unterminated string"))params.reason="QUOTE";
            else if(detail.startsWith("S2 line reference"))params.reason="REFERENCE";
            else if(/^Encoded S[12] line is too long/.test(detail))params.reason="LINE_LONG";
            else if(/^(Character |Special symbol|Raw byte)/.test(detail))params.reason="CHARACTER";
        }
    }
    return {code:code==="CHECKSUM_MISMATCH"?"CHECKSUM_ERROR":code,severity:"error",params,frameOffset:error.frameOffset};
}

self.onmessage=async ({data:job})=>{
    const {jobId,op}=job;
    const send=payload=>self.postMessage({api:version.api,vendor:"sharp",jobId,...payload},payload.bytes?[payload.bytes]:[]);
    if (op==="cancel") {
        if (active?.jobId===jobId && job.api===version.api && job.vendor==="sharp") active.controller.abort();
        return;
    }
    if (active) {
        if (active.jobId!==jobId) send({event:"error",diagnostics:[{code:"BUSY",severity:"error",params:{}}]});
        return;
    }
    const controller=new AbortController();
    active={jobId,controller};
    try {
        let last=-Infinity;
        const result=await execute(job,controller.signal,p=>{
            if(performance.now()-last>=100 || p.processedFrames===p.totalFrames) {
                last=performance.now();
                send({event:"progress",...p});
            }
        });
        controller.signal.throwIfAborted();
        send({event:"result",diagnostics:[],...result});
    } catch(e) {
        send(controller.signal.aborted?{event:"cancelled"}:{event:"error",diagnostics:[issue(e)]});
    } finally {active=null}
};
