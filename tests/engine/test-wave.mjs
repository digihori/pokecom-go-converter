import assert from "node:assert/strict";
import {wave,slices} from "../../site/wave.mjs";
for (const frames of [63,64,65,127,128,129]) {
    const chunks=[...slices(frames,4,64)];
    let expected=0;
    for(const [first,n] of chunks) {
        assert.equal(first,expected);
        assert(n<=64 && chunks[0][1]-n<=1);
        expected+=n;
    }
    assert.equal(expected,frames);
}
const riff=Buffer.from('RIFF','ascii');
const le=n=>{const b=Buffer.alloc(4);b.writeUInt32LE(n);return b};
const packet=(...data)=>new Blob([riff,le(new Blob(data).size),...data]);
const fmt=Buffer.from('01000100401f0000401f000001000800','hex');
const start=['WAVEJUNK',le(1),'x\0','fmt ',le(16),fmt,'data',le(2)];
const pcm=await wave(packet(...start,'ab'));
assert.equal(pcm.fmt.totalFrames,2);
assert.equal((await pcm.read(1,1))[0],98);
for(const file of [packet(...start,'a'),packet(...start,'abdata',le(2),'ab'),packet("WAVEdata",le(0xffffffff))])
    await assert.rejects(wave(file));

const dataHeader=["WAVEfmt ",le(16),fmt,"data"];
function incorrectRiffSize(...chunks) {
    return new Blob([riff,le(new Blob(chunks).size+4),...chunks]);
}
const playable=await wave(incorrectRiffSize(...dataHeader,le(4),"abcd"));
assert.equal(playable.fmt.totalFrames,4);
assert.deepEqual([...await playable.read(0,4)],[97,98,99,100]);
await assert.rejects(wave(incorrectRiffSize(...dataHeader,le(8),"abcd")),/TRUNCATED_INPUT/);
await assert.rejects(wave(incorrectRiffSize(...dataHeader,le(4),"abcdJUNK",le(0))),/TRUNCATED_INPUT/);

console.log('RIFF bounds and equal slices OK');
assert.throws(()=>[...slices(0,4)]);
assert.throws(()=>[...slices(1,4,0)]);
