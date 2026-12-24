"use strict";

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
            if (decodeJob || (!reading() && $("status").textContent===tr("チェック中…","Checking…"))) return alert(tr("処理の完了後に更新してください","Wait for conversion to finish before updating."));
            audio.pause();
            if (!registration.waiting) return location.reload();
            applying = true;
            registration.waiting.postMessage("apply-update");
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
