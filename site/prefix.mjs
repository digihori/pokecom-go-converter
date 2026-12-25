// Read only the leader and the first framed type byte before full decoding.
import {wave,slices} from "./wave.mjs";

const types=new Map([
    [0x02,"old-basic"],[0x12,"old-basic"],[0x62,"old-bin"],
    [0x07,"modern-basic"],[0x17,"modern-basic"],[0x27,"modern-basic"],
    [0x37,"modern-basic"],[0x67,"modern-bin"]
]);

function sharpType(bits){
    // OLD inserts four stop bits after the low nibble, S1/S2 just one.
    const low=(bits>>1)&15, start=low===2?9:6;
    const stops=low===2?0x0f:0x01;
    if((bits&1) || ((bits>>start)&1) || ((bits>>5)&stops)!==stops)return;
    if(((bits>>(start+5))&3)!==3)return;
    return types.get(low|(((bits>>(start+1))&15)<<4))??"unsupported";
}

function casioType(bits){
    if((bits&0xc01)!==0xc00)return;
    let parity=0;
    for(let i=1;i<=9;i++)parity^=(bits>>i)&1;
    if(parity)return;
    const kind=(bits>>5)&15;
    if(kind===14)return "put";
    return kind===13?"save":kind===15?"save-a":"unsupported";
}

// Both protocols use 16 or 8 half cycles per bit. Measure the leader over
// many crossings so that fractional sample periods do not bias the decision.
function track(rate){
    let sign=0,last=-1,count=0,origin=0;
    let vendor,period,start,bitStart,pulses=0,bits=0,unit=0;
    function sample(value,frame){
        // Silence after a leader is also a missing header, even without another edge.
        if(vendor && start==null && frame-last>period*3)start=bitStart=last;
        const next=value>=0.015?1:value<=-0.015?-1:0;
        if(!next || next===sign)return;
        sign=next;
        const edge=last,span=frame-edge;
        last=frame;
        if(!vendor){
            if(edge<0 || span>Math.ceil(rate/4000)){
                count=0;origin=frame;
            }else if(++count===480){
                const hz=240*rate/(frame-origin);
                if(Math.abs(hz-2400)<120)vendor="casio";
                if(Math.abs(hz-4000)<200)vendor="sharp";
                if(vendor)period=(frame-origin)/480;
                count=0;origin=frame;
            }
            return;
        }
        if(start==null){
            if(span<period*1.5)return;
            start=bitStart=edge;
        }
        // Count crossings in each bit, allowing for sample rounding.
        const elapsed=(frame-bitStart)/period;
        pulses++;
        if(elapsed<15.2)return;
        // A SHARP frequency transition can add one crossing at the bit boundary.
        const low=pulses===8 || (vendor==="sharp" && pulses===9);
        const high=pulses===16 || (vendor==="sharp" && pulses===17);
        if(elapsed>18 || (!low && !high)){
            unit=bits=0;
        }else{
            if(high)bits|=1<<unit;
            if(++unit===(vendor==="casio"?12:16)){
                const key=vendor==="casio"?casioType(bits):sharpType(bits);
                unit=bits=0;
                if(key)return {vendor,key};
            }
        }
        pulses=0;
        bitStart=frame;
    }
    return {sample,get vendor(){return vendor},get start(){return start}};
}

function reader(view,fmt){
    if(fmt.encoding==="float" && fmt.bits===32)return i=>view.getFloat32(i,true);
    if(fmt.encoding==="pcm")switch(fmt.bits){
        case 8:return i=>(view.getUint8(i)-128)/128;
        case 16:return i=>view.getInt16(i,true)/32768;
        case 24:return i=>(view.getUint16(i,true)+(view.getInt8(i+2)<<16))/8388608;
        case 32:return i=>view.getInt32(i,true)/2147483648;
    }
    throw Object.assign(new Error(),{diagnostic:"UNSUPPORTED_PCM"});
}

export async function probe(file,channel,vendor,progress=()=>{}){
    const {fmt,read}=await wave(file);
    const {sampleRate:rate,channels,bits,blockAlign,totalFrames}=fmt;
    if(rate<8000||rate>192000)return {code:"UNSUPPORTED_PCM"};
    const tracks=channel==="auto"||channel==null?Array.from({length:channels},(_,i)=>i):[channel];
    if(tracks.some(c=>!Number.isInteger(c)||c<0||c>=channels))return {code:"INVALID_CHANNEL"};
    const scan=tracks.map(()=>track(rate));
    let deadline=Infinity;
    for(const [first,size] of slices(totalFrames,blockAlign,Math.floor(rate/4))){
        if(first>=deadline)return {code:"HEADER_NOT_RECOGNIZED"};
        const n=Math.min(size,deadline-first);
        const pcm=await read(first,n);
        const get=reader(new DataView(pcm.buffer,pcm.byteOffset,pcm.byteLength),fmt);
        for(let i=0;i<n;i++){
            const frame=first+i;
            if(frame>=deadline)return {code:"HEADER_NOT_RECOGNIZED"};
            for(let k=0;k<tracks.length;k++){
                const s=scan[k];
                const result=s.sample(get(i*blockAlign+tracks[k]*bits/8),frame);
                if(s.vendor && s.vendor!==vendor)return {code:"VENDOR_MISMATCH"};
                if(s.start!=null)deadline=Math.min(deadline,s.start+3*rate);
                if(result)return result;
            }
        }
        if(first%rate<size)progress({processedFrames:first+n,totalFrames});
    }
    return {code:scan.some(s=>s.vendor)?"HEADER_NOT_RECOGNIZED":"NO_SIGNAL"};
}

if(typeof self!=="undefined" && typeof document==="undefined"){
    self.onmessage=async ({data})=>{
        try { self.postMessage(await probe(data.file,data.channel,data.vendor,p=>self.postMessage(p))); }
        catch(e){ self.postMessage({code:e.diagnostic||"READ_ERROR"}); }
    };
}
