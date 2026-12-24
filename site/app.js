"use strict";
const $ = id => document.getElementById(id);
const sharp = () => $("vendor").value === "sharp";
const binary = () => $("kind").value === "bin";
const reading = () => $("readWav").checked;
let binaryBytes, binaryFilename, binaryPadding=0;
const hex = value => value.toString(16).toUpperCase().padStart(4,"0");
const sample = '10 PRINT "HELLO PB"\n20 FOR I=1 TO 5\n30 PRINT I\n40 NEXT I\n50 END';
const audio = new Audio();
const limit = 65536;
let worker, timer, url, playbackUrl, revision = 0, bank = 0;

function showStatus(title, error = "", state = "idle") {
    $("previousWav").hidden = !$("previousDownload").hasAttribute("href") || state==="ok" || state==="checking";
    $("check").className = state;
    $("copyError").hidden=!error;
    label("status",title);
    label("error",error || (()=>""));
}
function fail(message) {
    showStatus(()=>tr("要確認","Check input"), message, "bad");
}
function reset() {
    revision++;
    clearTimeout(timer);
    worker?.terminate();
    audio.pause();
    if (url) {
        audio.removeAttribute("src");
        audio.load();
        if (playbackUrl) URL.revokeObjectURL(playbackUrl);
        playbackUrl = null;
        // Retain only the last successful download until its replacement is ready.
        const previous=$("previousDownload");
        previous.href=url;
        previous.download=$("download").download;
        previous.textContent=$("download").dataset.description;
        url = null;
    }
    $("toPlayer").hidden=true;
    $("download").removeAttribute("href");
    $("download").setAttribute("aria-disabled", "true");
    $("play").disabled = $("seek").disabled = true;
    $("seek").value = 0;
    $("time").textContent = "0:00";
    $("size").textContent = "";
    label("steps",()=>"");
    $("meter").value = 0;
}
function clock(seconds) {
    return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}
// SHARP emits canonical 8 kHz unsigned 8-bit mono PCM. Its 4 kHz leader
// sits at Nyquist and can disappear in the browser's resampling filter.
// Hold each sample for three frames at 24 kHz, preserving all pulse edges.
function sharpPlayback(wav) {
    const header = wav.slice(0,44);
    const view = new DataView(header.buffer);
    const size = (wav.length - 44) * 3;
    view.setUint32(4,36 + size,true);
    view.setUint32(24,24000,true);
    view.setUint32(28,24000,true);
    view.setUint32(40,size,true);
    const parts = [header];
    // Blob copies each chunk, so reuse a bounded scratch buffer for large BINs.
    const chunk = new Uint8Array(65536 * 3);
    for (let i=44; i<wav.length;) {
        let n=0;
        while (n<chunk.length && i<wav.length) {
            const value=wav[i++];
            chunk[n++]=value;
            chunk[n++]=value;
            chunk[n++]=value;
        }
        parts.push(new Blob([chunk.subarray(0,n)]));
    }
    return new Blob(parts,{type:"audio/wav"});
}

function ready(wav, name) {
    const previous=$("previousDownload");
    if(previous.hasAttribute("href")){
        URL.revokeObjectURL(previous.href);
        previous.removeAttribute("href");
    }
    url = URL.createObjectURL(new Blob([wav], {type: "audio/wav"}));
    if (sharp()) playbackUrl = URL.createObjectURL(sharpPlayback(wav));
    audio.src = playbackUrl || url;
    $("toPlayer").hidden=false;
    $("download").href = url;
    $("download").download = name + ".wav";
    $("download").dataset.description=[$("model").value.toUpperCase(),$("kind").value.toUpperCase(),name+".wav"].join(" · ");
    $("download").setAttribute("aria-disabled", "false");
    $("size").textContent = (wav.length / 1000).toFixed(0) + " KB";
    $("seek").max = (wav.length - 44) / (sharp()?8000:22050);
    $("time").textContent = clock(Number($("seek").max));
    $("play").disabled = $("seek").disabled = false;
    showStatus(()=>tr("✓ チェック完了","✓ Ready"), "", "ok");
}
function update() {
    reset();
    const token = revision;
    const source = $("source").value;
    const all = !sharp() && $("all").checked;
    const name = $("name").value.toUpperCase();
    $("warning").hidden = !all;
    $("formatBadge").textContent=sharp()
        ? engines.sharp.capabilities.find(c=>c.model===$("model").value && c.kind===$("kind").value)?.format || "SHARP"
        : all?"SAVE A":"SAVE";
    $("bank").disabled = all;
    $("tapeName").textContent = name;
    $("wavname").textContent = name + ".wav";
    const length = Math.min(source.length, limit);
    const rows = source.slice(0, length).split("\n").length;
    $("numbers").textContent = Array.from({length: Math.min(rows, 4096)}, (_, i) => i + 1).join("\n");
    $("numbers").scrollTop = $("source").scrollTop;
    label("count",()=>"—");
    const startAddress = parseInt($("address").value,16);
    if (binary()) {
        label("binaryInfo",()=>"");
        $("binaryPreview").hidden=$("copyBinary").hidden=true;
        if (!binaryBytes) return showStatus(()=>tr("BIN・DMP・HEX・IHX ファイルを選択してください","Choose a BIN, DMP, HEX or IHX file"));
        if (!/^[0-9a-f]{1,4}$/i.test($("address").value) || startAddress+binaryBytes.byteLength>65536)
            return fail(()=>tr("16ビットのアドレス範囲を確認してください","Check the 16-bit address range."));
        const size=binaryBytes.byteLength;
        showDump($("binaryPreview"),binaryBytes,startAddress);
        $("binaryPreview").hidden=$("copyBinary").hidden=false;
        const padding=binaryPadding;
        label("binaryInfo",()=>hex(startAddress)+" – "+hex(startAddress+size-1)+" · "+size+tr(" バイト"," bytes")+
            (padding?tr("\n空き "+padding+" バイトを 00 で補完","\nFilled "+padding+" gap bytes with 00"):""));
    } else if (!source.trim()) return showStatus(()=>tr("ソースを入力してください","Enter BASIC source"));
    if (!binary() && (source.length > limit || rows > 4096)) return fail(()=>tr("入力上限は65,536文字、4,096行です。","The limit is 65,536 characters and 4,096 lines."));
    showStatus(()=>tr("チェック中…","Checking…"),"","checking");
    timer = setTimeout(() => {
        const job = {op:"encode",model:$("model").value,name,kind:$("kind").value};
        if (binary()) Object.assign(job,{bytes:binaryBytes,startAddress});
        else job.text=source;
        if (!sharp()) Object.assign(job,{format:all?"SAVE A":"SAVE",bank,expanded:$("memory").value==="1568"});
        worker=requestJob($("vendor").value,job,response=>{
            if (token!==revision) return;
            clearTimeout(timer);
            const data=response.meta||{};
            if (data.banks) {
                bank = data.bank;
                $("bank").replaceChildren(...(all ? [new Option(tr("全バンク","All banks"), "")] :
                    data.banks.map(id => new Option("P" + id, id, false, id === bank))));
                const max = Number($("memory").value);
                $("meter").max = max;
                $("meter").value = data.steps;
                label("steps",()=>data.steps + " / " + max + tr(" ステップ"," steps"));
                const lines = data.lines;
                label("count",()=> (all ? tr("全バンク","All banks") : "P" + bank) + " · " + lines + tr(" 行",lines===1?" line":" lines"));
            }
            if (response.event!=="result") return fail(()=>diagnostic(response));
            ready(new Uint8Array(response.bytes), name || "PROGRAM");
        });
        timer=setTimeout(()=>{
            if(token!==revision) return;
            worker.terminate();
            fail(()=>tr("処理時間が上限を超えました。","Conversion timed out."));
        },8000);
    }, 220);
}
function loadSource(text, filename, name) {
    $("source").value = text;
    $("source").scrollTop = $("source").scrollLeft = 0;
    $("filename").textContent = filename;
    $("name").value = name;
    bank = 0;
    $("all").checked = /^\s*\[P[0-9]\]\s*$/m.test(text);
    $("single").checked = !$("all").checked;
    update();
}
async function readFile(file) {
    if (!file) return;
    reset();
    const token = revision;
    showStatus(()=>tr("読み込み中…","Reading…"));
    try {
        if (file.size > limit) throw Error("size");
        const bytes = await file.arrayBuffer();
        if (token !== revision) return;
        let text;
        try {
            text = new TextDecoder("utf-8", {fatal:true}).decode(bytes);
        } catch {
            text = new TextDecoder("shift_jis", {fatal:true}).decode(bytes);
        }
        if (text.includes("\0")) throw Error("text");
        const stem = file.name.replace(/\.[^.]+$/, "").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,$("name").maxLength);
        loadSource(text, file.name, stem || "PROGRAM");
    } catch (e) {
        if (token === revision) fail(()=>e.message==="size" ? tr("64 KiB以下のファイルを選択してください。","Choose a file up to 64 KiB.") : tr("UTF-8 または Shift_JIS のテキストを選択してください。","Choose a UTF-8 or Shift_JIS text file."));
    }
}
for (const [button,target] of [["toPlayer","play"],["toResult","recovered"]]){
    $(button).onclick=()=>{
        $(target).focus({preventScroll:true});
        $(target).scrollIntoView({block:"center"});
    };
}
$("help").onclick = () => $("guide").showModal();
$("open").onclick = () => $("file").click();
$("file").onchange = e => {
    readFile(e.target.files[0]);
    e.target.value = "";
};
document.ondragover = e => { e.preventDefault(); document.body.classList.add("drag"); };
document.ondragleave = e => { if (!e.relatedTarget) document.body.classList.remove("drag"); };
document.ondrop = e => {
    e.preventDefault();
    document.body.classList.remove("drag");
    const file=e.dataTransfer.files[0];
    if(!file)return;
    if(!reading() && !binary()) return readFile(file);
    const target=$(reading()?"recording":"binaryFile");
    const transfer=new DataTransfer();
    transfer.items.add(file);
    target.files=transfer.files;
    target.dispatchEvent(new Event("change"));
};
$("source").onscroll = () => { $("numbers").scrollTop = $("source").scrollTop; };
$("source").oninput = update;
$("name").oninput = update;
$("name").onblur = () => { $("name").value = $("name").value.toUpperCase(); };
$("bank").onchange = () => { bank = Number($("bank").value); update(); };
for (const id of ["memory","single","all"]) $(id).onchange = update;
$("clear").onclick = () => { loadSource("", "UNTITLED.bas", "PROGRAM"); $("source").focus(); };
$("sample").onclick = () => loadSource(sharp()?'10 PRINT "HELLO"\n20 END':sample, "SAMPLE.bas", "SAMPLE");
$("play").onclick = async () => {
    if (!audio.paused) return audio.pause();
    const token = revision;
    try { await audio.play(); }
    catch { if (token === revision) fail(()=>tr("再生できません。WAVをダウンロードしてお試しください。","Playback failed. Try downloading the WAV.")); }
};
audio.onplay = audio.onpause = () => {
    $("play").textContent = audio.paused ? "▶" : "Ⅱ";
    playLabel();
};
function playLabel() {
    $("play").setAttribute("aria-label", audio.paused ? tr("再生","Play") : tr("一時停止","Pause"));
}
window.addEventListener("uilanguage",()=>{
    playLabel();
    const option = $("bank").options[0];
    if (option?.value==="") option.textContent=tr("全バンク","All banks");
});
audio.ontimeupdate = () => {
    $("seek").value = audio.currentTime;
    $("time").textContent = clock(Math.max(0, Number($("seek").max) - audio.currentTime));
};
$("seek").oninput = () => { audio.currentTime = Number($("seek").value); };
loadSource(sample, "SAMPLE.bas", "SAMPLE");
