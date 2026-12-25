const assert=require("node:assert/strict");
const fs=require("node:fs");
const {save}=require("./test-save.cjs");

module.exports=async function testBinaryView(page){
    const el=id=>page.locator("#"+id);
    const select=(id,value)=>el(id).selectOption(value);
    const bytes=Buffer.from(Array.from({length:65536},(_,i)=>(i*73+128)&255));
    const expected=[];
    for(let i=0;i<bytes.length;i+=16){
        expected.push(i.toString(16).padStart(4,"0")+"  "+bytes.subarray(i,i+16).toString("hex").match(/../g).join(" "));
    }
    const full=expected.join("\n").toUpperCase();
    await page.evaluate(()=>Object.defineProperty(navigator,"clipboard",{
        configurable:true,value:{writeText:async text=>{window.copiedDump=text}}
    }));
    async function verify(id,copy){
        const view=el(id);
        await view.waitFor();
        assert.equal(await view.textContent(),full);
        for(const width of [1280,320]){
            await page.setViewportSize({width,height:810});
            const bounds=await view.evaluate(node=>{
                node.scrollLeft=node.scrollWidth;
                node.scrollTop=node.scrollHeight;
                return {x:node.scrollLeft,y:node.scrollTop,overflow:document.documentElement.scrollWidth-innerWidth};
            });
            assert(bounds.y>0 && (width!==320 || bounds.x>0) && bounds.overflow<=1,JSON.stringify(bounds));
        }
        await page.evaluate(()=>window.copiedDump=null);
        await el(copy).click();
        assert.equal(await page.evaluate(()=>window.copiedDump),full);
    }
    await el("makeWav").check();
    await select("vendor","sharp");
    await select("model","pc-1360k");
    await select("kind","bin");
    await el("address").fill("0000");
    const upload=buffer=>el("binaryFile").setInputFiles({name:"FULL.bin",mimeType:"application/octet-stream",buffer});
    await upload(bytes);
    await verify("binaryPreview","copyBinary");
    await page.waitForSelector("#download[href]");
    const wav=await save(page,"download");
    await el("readWav").check();
    await select("decodeVendor","sharp");
    await el("recording").setInputFiles(await wav.path());
    await el("decode").click();
    await page.waitForFunction(()=>document.getElementById("cancel").disabled,null,{timeout:60000});
    assert(await el("recovered").isVisible(),await el("report").innerText());
    assert.equal(await page.locator("#range,#offset").count(),0);
    await verify("preview","copyResult");
    const dump=await save(page,"saveResult","全領域.BIN","全領域.dmp");
    const hex=await save(page,"saveResult","全領域.DMP","全領域.hex","hex");
    for(const file of [dump,hex])assert.equal(fs.readFileSync(await file.path(),"utf8"),full+"\n");
    const bin=await save(page,"saveResult",undefined,undefined,"bin");
    assert(fs.readFileSync(await bin.path()).equals(bytes));
    await el("makeWav").check();
    await upload(bytes.subarray(0,17));
    await el("address").fill("FFEF");
    await el("binaryPreview").filter({hasText:"FFFF"}).waitFor();
    assert.equal((await el("binaryPreview").textContent()).split("\n")[1],"FFFF  10");
    console.log("Full 65536-byte BIN, both scroll axes and clipboard, file round trip and partial row OK");
};
