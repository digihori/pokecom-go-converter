// Match Pokecom GO Plus MachineCodeFileParser and the single-WAV memory image.
export class MachineCodeError extends Error {
    constructor(code,line){
        super(code);
        this.line=line;
    }
}

export async function readMachineCode(file){
    const ext=/\.([^.]+)$/.exec(file.name)?.[1].toLowerCase();
    if(!file.size)throw new MachineCodeError("empty");
    if(ext==="bin" || !ext){
        if(file.size>65536)throw new MachineCodeError("range");
        return {bytes:await file.arrayBuffer(),padding:0};
    }
    if(!["dmp","hex","ihx"].includes(ext))throw new MachineCodeError("extension");
    if(file.size>4*1024*1024)throw new MachineCodeError("size");
    const raw=await file.arrayBuffer();
    let text;
    try { text=new TextDecoder("utf-8",{fatal:true}).decode(raw); }
    catch { throw new MachineCodeError("utf8"); }
    const first=/^[^\S\r\n]*([^\s;#])/m.exec(text)?.[1];
    const intel=ext==="ihx" || (ext==="hex" && first===":");
    // SC61 may append a DOS end marker to a dump.
    if(!intel)text=text.trimEnd().replace(/\x1a$/,"");
    const memory=new Uint8Array(65536),used=new Uint8Array(65536);
    let low=65536,high=0,count=0,base=0,eof=false,line=0;
    function fail(code){throw new MachineCodeError(code,line)}
    function put(address,data){
        if(address+data.length>65536)fail("range");
        for(let i=address;i<address+data.length;i++){
            if(used[i])fail("overlap");
            used[i]=1;
        }
        memory.set(data,address);
        low=Math.min(low,address);
        high=Math.max(high,address+data.length);
        count+=data.length;
    }
    function unpack(hex){
        const data=new Uint8Array(hex.length/2);
        for(let i=0;i<data.length;i++)data[i]=parseInt(hex.slice(i*2,i*2+2),16);
        return data;
    }
    function dumpRow(row){
        const content=row.split(/[;#]/,1)[0].trim();
        if(!content)return;
        if(!/^[0-9a-f]{4}(?=[:\s])/i.test(content))fail("address");
        const address=parseInt(content.slice(0,4),16);
        const parts=content.slice(4).trim().replace(/^:/,"").split(":");
        // The optional trailing byte is syntax-only in PGP dumps.
        if(parts.length>2 || (parts.length===2 && !/^[0-9a-f]{2}$/i.test(parts[1].trim())))fail("suffix");
        const data=parts[0].replace(/\s/g,"");
        if(!/^[0-9a-f]+$/i.test(data) || data.length%2)fail("data");
        if(address+data.length/2>65536)fail("range");
        put(address,unpack(data));
    }
    function intelRow(row){
        if(eof)fail("afterEnd");
        if(row.length<11 || row.length>521 || row.length%2!==1 || !/^:[0-9a-f]+$/i.test(row))fail("record");
        const record=unpack(row.slice(1));
        const n=record[0],address=record[1]*256+record[2],type=record[3];
        if(record.length!==n+5)fail("length");
        if(record.reduce((sum,b)=>sum+b,0)%256)fail("checksum");
        if(type!==0 && address!==0)fail("control");
        switch(type){
            case 0:
                if(n)put(base+address,record.subarray(4,4+n));
                break;
            case 1:
                if(n)fail("control");
                eof=true;
                break;
            case 2: case 4:
                if(n!==2)fail("control");
                base=(record[4]*256+record[5])*(type===2?16:65536);
                if(base>65535)fail("range");
                break;
            case 3: case 5:
                // Execution entry points are not load addresses.
                if(n!==4)fail("control");
                break;
            default:fail("type");
        }
    }
    for(const [rawLine] of text.matchAll(/[^\r\n]*(?:\r\n?|\n|$)/g)){
        line++;
        const row=rawLine.trim();
        if(!row || /^[;#]/.test(row))continue;
        if(intel)intelRow(row);
        else dumpRow(row);
    }
    if(intel && !eof)throw new MachineCodeError("missingEnd");
    if(!count)throw new MachineCodeError("empty");
    return {bytes:memory.buffer.slice(low,high),address:low,padding:high-low-count};
}
