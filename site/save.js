"use strict";

// Keep download names independent of the cassette name and its device limits.
{
    const dialog=$("saveDialog"), field=$("saveName"), error=$("saveError");
    const forbidden=/[\x00-\x1f\x7f<>:"/\\|?*]/;
    let pending;

    function clearError(){
        error.textContent="";
        field.removeAttribute("aria-invalid");
    }
    function openSave(name,extension,content){
        pending={extension,content};
        clearError();
        const safe=Array.from(name||"",c=>forbidden.test(c)?"_":c).join("").trim().replace(/[. ]+$/,"");
        field.value=safe||"PROGRAM";
        $("saveExtension").textContent=extension;
        dialog.showModal();
        field.focus();
        field.select();
    }
    field.oninput=clearError;
    $("cancelSave").onclick=()=>dialog.close();
    dialog.onclose=()=>{if(!dialog.open)pending=null};
    $("saveForm").onsubmit=event=>{
        event.preventDefault();
        if(!pending)return;
        const {extension,content}=pending;
        let stem=field.value.trim();
        while(stem.toLowerCase().endsWith(extension))stem=stem.slice(0,-extension.length).trimEnd();
        function invalid(message){
            error.textContent=message;
            field.setAttribute("aria-invalid","true");
            field.focus();
        }
        if(!stem || /^\.+$/.test(stem))return invalid(tr("ファイル名を入力してください。","Enter a file name."));
        if(forbidden.test(stem) || stem.endsWith("."))
            return invalid(tr("ファイル名に使えない記号または末尾のピリオドを取り除いてください。","Remove invalid file name characters or the trailing period."));
        if(new TextEncoder().encode(stem+extension).length>255)
            return invalid(tr("ファイル名を短くしてください。","Shorten the file name."));
        const link=document.createElement("a");
        link.download=stem+extension;
        // WAV URLs belong to the player. Only revoke URLs created here.
        const temporary=content instanceof Blob;
        link.href=temporary?URL.createObjectURL(content):content;
        document.body.append(link);
        link.click();
        link.remove();
        if(temporary)setTimeout(()=>URL.revokeObjectURL(link.href),60000);
        dialog.close();
    };
    for(const id of ["download","previousDownload"]){
        $(id).onclick=event=>{
            event.preventDefault();
            const link=event.currentTarget;
            if(link.hasAttribute("href"))openSave(link.download.slice(0,-4),".wav",link.href);
        };
    }
    $("export").onclick=()=>openSave($("name").value,".bas",
        new Blob([$("source").value],{type:"text/plain;charset=utf-8"}));
    $("saveResult").onclick=()=>{
        const bin=result.kind==="bin";
        openSave(result.meta.name,bin?".bin":".bas",new Blob([bin?result.bytes:result.text]));
    };
}
