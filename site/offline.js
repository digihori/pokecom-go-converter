"use strict";

// Keep local programs separate from the replaceable service worker cache.
const database = new Promise((resolve, reject) => {
    const request = indexedDB.open("pokecom-converter", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("programs");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
});
async function storage(write, operation) {
    const db = await database;
    return new Promise((resolve, reject) => {
        const tx = db.transaction("programs", write ? "readwrite" : "readonly");
        const request = operation(tx.objectStore("programs"));
        tx.oncomplete = () => resolve(request.result);
        tx.onabort = () => reject(tx.error);
    });
}
function snapshot() {
    return {vendor:$("vendor").value,source: $("source").value, name: $("name").value, filename: $("filename").textContent,
        model: $("model").value, memory: $("memory").value, all: $("all").checked, bank, date: Date.now()};
}
function restore(item, fromDraft = false) {
    $("filename").textContent = item.filename;
    $("source").value = item.source;
    $("source").scrollTop = $("source").scrollLeft = 0;
    for (const key of ["name", "model", "memory"]) $(key).value = item[key];
    $(item.all ? "all" : "single").checked = true;
    bank = item.bank;
    update(fromDraft);
}
function storageError() {
    label("saved",()=>tr("端末保存ができません。.bas で保存してください。","Local storage unavailable. Download a .bas file."));
}
const sessionDrafts=new Map();
function saveDraft() {
    if (binary() || reading()) return Promise.resolve();
    const item = snapshot();
    sessionDrafts.set(draftKey(item.vendor,item.model),item);
    if (item.source.length > limit) return Promise.reject(new Error("入力上限超過"));
    return storage(true, store => store.put(item, draftKey(item.vendor,item.model)));
}
const draftKey = (vendor,model) => "draft:"+vendor+":"+model;
const initialRevision = revision;
async function startup() {
    const previous = await storage(false, store => store.get("draft"));
    const last = await storage(false, store => store.get("lastModel"));
    const vendor = last?.vendor || "casio";
    const model = last?.model || previous?.model || "PB-100";
    const draft = await storage(false, store => store.get(draftKey(vendor,model))) ||
        (vendor==="casio" && previous?.model===model ? previous : null);
    if (revision!==initialRevision) return;
    configure(vendor,model);
    if (draft) {
        restore(draft,true);
        label("saved",()=>tr("下書きを復元","Draft restored"));
    } else if (vendor==="sharp") defaultSource();
}
window.addEventListener("draftchange", () => {
    const current = revision;
    const last={vendor:$("vendor").value,model:$("model").value};
    storage(true,store=>store.put(last,"lastModel")).catch(storageError);
    saveDraft().then(() => {
        if (revision === current) label("saved",()=>tr("下書き保存済み","Draft saved"));
    }).catch(storageError);
});
$("saveLocal").onclick = async () => {
    const item = snapshot();
    if (!item.source.trim() || item.source.length > limit) {
        label("saved",()=>tr("保存するソースを確認してください。","Check the source before saving."));
        return;
    }
    try {
        // Store a new revision even if another program uses the same tape name.
        await storage(true, store => store.add({...item, saved:true}, item.date));
        label("saved",()=>tr("一覧に保存しました","Saved to library"));
    } catch { storageError(); }
};
async function listPrograms() {
    try {
        const items = (await storage(false, store => store.getAll())).filter(item => item.saved);
        const entries = $("entries");
        entries.replaceChildren();
        for (const item of items.reverse()) {
            const row = document.createElement("div");
            row.className = "row";
            const open = document.createElement("button");
            open.textContent = (item.name || item.filename) + " · " + item.model + " · " +
                new Date(item.date).toLocaleString(language);
            open.onclick = () => {
                if ($("source").value !== item.source && !confirm(tr("現在の下書きを置き換えますか？","Replace the current draft?"))) return;
                configure(item.vendor||"casio",item.model);
                restore(item);
                $("library").close();
            };
            const remove = document.createElement("button");
            remove.textContent = tr("削除","Delete");
            remove.onclick = async () => {
                if (!confirm(tr(open.textContent + " を削除しますか？","Delete " + open.textContent + "?"))) return;
                try {
                    await storage(true, store => store.delete(item.date));
                    await listPrograms();
                } catch { storageError(); }
            };
            row.append(open, remove);
            entries.append(row);
        }
        if (!entries.childElementCount) entries.textContent = tr("保存したプログラムはありません。","No saved programs yet.");
        if (!$("library").open) $("library").showModal();
    } catch { storageError(); }
}
$("browse").onclick = listPrograms;
$("export").onclick = () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([$("source").value], {type:"text/plain;charset=utf-8"}));
    link.download = ($("name").value || "PROGRAM") + ".bas";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
};

window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    $("install").hidden = false;
    $("install").onclick = async () => {
        $("install").hidden = true;
        await event.prompt();
    };
});
async function enableOffline() {

    if (!window.isSecureContext || !("serviceWorker" in navigator)) {
        label("offline",()=>tr("オンライン版 · オフライン利用にはHTTPSが必要です","Online only · HTTPS required for offline use"));
        return;
    }
    label("offline",()=>tr("オフライン準備中…","Preparing offline access…"));
    let applying = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (applying) location.reload();
    });
    const registration = await navigator.serviceWorker.register("./sw.js", {updateViaCache:"none"});
    function offerUpdate() {
        $("updateNotice").hidden = false;
        $("apply").onclick = async () => {
            try {
                if (decodeJob || (!reading() && $("status").textContent===tr("チェック中…","Checking…"))) return alert(tr("処理の完了後に更新してください","Wait for conversion to finish before updating."));
                await saveDraft();
                audio.pause();
                if (!registration.waiting) return location.reload();
                applying = true;
                registration.waiting.postMessage("apply-update");
            } catch { storageError(); }
        };
    }
    function watch(worker) {
        worker.addEventListener("statechange", () => {
            if (worker.state === "installed" && navigator.serviceWorker.controller) offerUpdate();
            if (worker.state === "redundant" && !registration.active) label("offline",()=>tr("オフライン準備に失敗しました","Offline setup failed"));
        });
    }
    if (registration.waiting) offerUpdate();
    if (registration.installing) watch(registration.installing);
    registration.onupdatefound = () => watch(registration.installing);
    window.addEventListener("online", () => registration.update().catch(() => {}));
    await navigator.serviceWorker.ready;
    label("offline",()=>tr("✓ オフライン利用可","✓ Ready offline"));
}
enableOffline().catch(() => { label("offline",()=>tr("オフライン準備に失敗しました","Offline setup failed")); });
