"use strict";
const languageMenu = document.getElementById("language");
const languageKey = "pokecom-converter.language";
const labels = new Map();
let language;
const tr = (ja,en) => language==="ja" ? ja : en;

// Only bind UI labels. Never rewrite editor contents, file names or recovered text.
function label(id, render) {
    const element = document.getElementById(id);
    labels.set(element, render);
    element.textContent = render();
}
const staticLabels = [];
for (const [selector, attribute, key] of [
    ["[data-en]",null,"en"],["[data-label]","aria-label","label"],
    ["[data-placeholder]","placeholder","placeholder"]
]) {
    for (const element of document.querySelectorAll(selector)) {
        const ja = attribute ? element.getAttribute(attribute) : element.textContent;
        staticLabels.push(() => {
            const value = tr(ja,element.dataset[key]);
            if (attribute) element.setAttribute(attribute,value);
            else element.textContent = value;
        });
    }
}
function applyLanguage() {
    const preferred = (navigator.languages || [navigator.language])
        .map(tag=>tag.split("-")[0].toLowerCase()).find(code=>code==="ja" || code==="en");
    language = languageMenu.value==="auto" ? preferred || "en" : languageMenu.value;
    document.documentElement.lang = language;
    for (const render of staticLabels) render();
    for (const [element,render] of labels) element.textContent = render();
    window.dispatchEvent(new Event("uilanguage"));
}
try {
    const savedLanguage = localStorage.getItem(languageKey);
    if (["ja","en"].includes(savedLanguage)) languageMenu.value = savedLanguage;
} catch { /* Session-only selection when browser storage is disabled. */ }
languageMenu.onchange = () => {
    try { localStorage.setItem(languageKey,languageMenu.value); } catch {}
    applyLanguage();
};
window.addEventListener("languagechange",()=>{ if(languageMenu.value==="auto") applyLanguage(); });
applyLanguage();
