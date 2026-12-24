importScripts("engine/casio/kotlin-kotlin-stdlib.mjs", "engine/casio/pokecom-go-pb-pb-core.mjs",
    "engine/casio/pokecom-go-pb-pb-session.mjs", "engine/casio/pokecom-go-pb-web-converter.mjs");

self.onmessage = ({data}) => {
    try {
        const {source, name, all, bank, v2, expanded} = data;
        const result = self["org.digihori.pb:web-converter"].convert(source, name, all, bank, v2, expanded);
        self.postMessage(result, result.wav ? [result.wav.buffer] : []);
    } catch (e) {
        self.postMessage({error: e.message || "変換できませんでした。入力内容を確認してください。"});
    }
};
