import fs from "node:fs";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import recordings from "../fixtures/test-recordings.cjs";
import {execute} from "../../build/local/engine/casio/adapter.mjs";

for(const {name,path,format,sha} of recordings.casioRecordings(process.argv[2])){
    const file=await fs.openAsBlob(path);
    for(const model of ["PB-100","PB-110"]){
        const result=await execute({api:"0.1",vendor:"casio",op:"decode",channel:"auto",model,file},
            new AbortController().signal,()=>{});
        assert.equal(result.event,"result",name+" "+JSON.stringify(result.diagnostics));
        assert.equal(result.format,format);
        assert.equal(createHash("sha256").update(result.text).digest("hex"),sha,name);
        console.log(model,name,format,"C1 OK");
    }
}
