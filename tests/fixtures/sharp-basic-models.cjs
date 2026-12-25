// Expected dialects and display behavior, independent of the engine manifest.
// Keep PC-1360K last for the following BIN test in integration.cjs.
module.exports = [
    ["1245","OLD"],["1250","OLD"],["1251","OLD"],["1255","OLD"],
    ["1260","S1","kana"],["1261","S1","kana"],["1350","S1","kana"],
    ["1401","S1"],["1402","S1"],["1450","S1","kana"],["1460","S1","kana"],
    ["1360","S2","kanji"],["1470u","S2","kanji"],["1360k","S2","kanji"]
].map(([number,format,script])=>({
    model:"pc-"+number,format,script,
    sample:script==="kanji"?"日本語ｱｲ":script==="kana"?"ABCｱｲ":"HELLO",
}));
