// The pinned SHARP codec emits 8 kHz unsigned mono PCM with two levels.
// Six frames per original sample preserve every 2/4 kHz transition.
const factor=6;
const rate=8000*factor;
const amplitude=Math.round(128*0.8);

// The pinned engine uses PC-1245 for the shared OLD BIN cassette format.
export const oldBinModel="pc-1245";

export function sharpCapabilities(caps){
    const oldBin=caps.find(c=>c.model===oldBinModel && c.kind==="bin");
    const oldBinAliases=caps
        .filter(c=>c.kind==="basic" && c.format==="OLD" && !caps.some(bin=>bin.kind==="bin" && bin.model===c.model))
        .map(c=>({...oldBin,model:c.model}));
    return [...caps,...oldBinAliases].map(c=>({...c,pcm:{...c.pcm,sampleRates:[rate]}}));
}

export function sharpWav(wav){
    const header=44;
    const input=new DataView(wav.buffer,wav.byteOffset,wav.byteLength);
    if(input.getUint32(24,true)!==8000 || input.getUint16(22,true)!==1 ||
       input.getUint16(34,true)!==8 || input.getUint32(40,true)!==wav.length-header)
        throw Error("Unexpected SHARP WAV layout");
    const output=new Uint8Array(header+(wav.length-header)*factor);
    output.set(wav.subarray(0,header));
    const view=new DataView(output.buffer);
    view.setUint32(4,output.length-8,true);
    view.setUint32(24,rate,true);
    view.setUint32(28,rate,true);
    view.setUint32(40,output.length-header,true);
    for(let i=header,j=header;i<wav.length;i++,j+=factor){
        const level=wav[i]===0?128-amplitude:128+amplitude;
        output.fill(level,j,j+factor);
    }
    return output.buffer;
}
