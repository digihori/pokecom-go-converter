// Based on the CASIO C3 RIFF reader. File offsets stay JS numbers throughout.
function fail(code) {
    throw Object.assign(new Error(code), {diagnostic:code});
}

export async function wave(file, signal) {
    if (!(file instanceof Blob)) fail("INVALID_INPUT");
    const view = async (offset, bytes) => {
        signal?.throwIfAborted();
        const buf = await file.slice(offset, offset+bytes).arrayBuffer();
        if (buf.byteLength !== bytes) fail("TRUNCATED_INPUT");
        return new DataView(buf);
    };
    const riff = await view(0, 12);
    if (riff.getUint32(0) !== 0x52494646 || riff.getUint32(8) !== 0x57415645) fail("UNSUPPORTED_FORMAT");
    const declaredEnd = 8 + riff.getUint32(4,true);
    const end = file.size;
    if (declaredEnd > end && declaredEnd !== end+4) fail("TRUNCATED_INPUT");
    if (declaredEnd < end) fail("INVALID_LENGTH");
    let fmt, data, length, chunks = 0;
    for (let at = 12; at < end;) {
        if (++chunks > 4096) fail("LIMIT_EXCEEDED");
        if (end-at < 8) fail("TRUNCATED_INPUT");
        const hdr = await view(at,8);
        const size = hdr.getUint32(4,true);
        at += 8;
        if (size > end-at) fail("TRUNCATED_INPUT");
        switch (hdr.getUint32(0)) {
            case 0x666d7420: { // fmt
                if (fmt || size < 16) fail("UNSUPPORTED_FORMAT");
                const fields = await view(at,16);
                const tag = fields.getUint16(0,true);
                if (tag !== 1 && tag !== 3) fail("UNSUPPORTED_FORMAT");
                fmt = {encoding:tag === 1 ? "pcm" : "float", channels:fields.getUint16(2,true),
                    sampleRate:fields.getUint32(4,true), blockAlign:fields.getUint16(12,true),
                    bits:fields.getUint16(14,true)};
                if (!fmt.blockAlign || fields.getUint32(8,true) !== fmt.sampleRate * fmt.blockAlign)
                    fail("INVALID_LENGTH");
                break;
            }
            case 0x64617461: // data
                if (data !== undefined) fail("UNSUPPORTED_FORMAT");
                data = at;
                length = size;
                break;
        }
        at += size;
        // The historical encoder can omit the last odd data pad.
        if (size % 2 && (at !== end || data !== at-size)) at++;
        if (at > end) fail("TRUNCATED_INPUT");
    }
    // Some WAV writers count the four-byte WAVE tag twice. Only accept this
    // discrepancy when the complete PCM data chunk ends at the physical EOF.
    if (declaredEnd !== end && (fmt?.encoding!=="pcm" || data+length!==end)) fail("TRUNCATED_INPUT");
    if (!fmt || data === undefined) fail("UNSUPPORTED_FORMAT");
    if (![1,2].includes(fmt.channels) || !fmt.sampleRate || fmt.blockAlign !== fmt.channels * fmt.bits / 8 || !length || length % fmt.blockAlign) fail("INVALID_LENGTH");
    fmt.totalFrames = length / fmt.blockAlign;
    return {fmt, read:async (i,n) => {
        const start = data + i * fmt.blockAlign;
        signal?.throwIfAborted();
        const bytes = new Int8Array(await file.slice(start,start+n*fmt.blockAlign).arrayBuffer());
        if (bytes.length !== n*fmt.blockAlign) fail("TRUNCATED_INPUT");
        return bytes;
    }};
}

export function* slices(total, width, maxFrames=65536) {
    const limit = Math.min(maxFrames,Math.floor(8388608/width));
    if (!Number.isSafeInteger(total) || total<1 || !Number.isSafeInteger(limit) || limit<1) fail("INVALID_LENGTH");
    const parts=Math.ceil(total/limit), size=Math.floor(total/parts), extra=total%parts;
    for(let i=0;i<parts;i++) yield [i*size+Math.min(i,extra),size+(i<extra?1:0)];
}
