import { storyIndex, CHP0, CHP1, CHP2, CHP3, CHP4, CHP5, CHP6, CHP7, changeMode, incrementIndex, gameMode, curChapter, selectChapter } from "./storyData.js";
import { startActivity } from "./activities.js";

export function story(chapter) {
    let index = storyIndex[chapter];
    switch(chapter) {
        case 0:
            progress(CHP0, index);
            break;
        case 1:
            progress(CHP1, index);
            break;
        case 2:
            progress(CHP2, index);
            break;
        case 3:
            progress(CHP3, index);
            break;
        case 4:
            progress(CHP4, index);
            break;
        case 5:
            progress(CHP5, index);
            break;
        case 6:
            progress(CHP6, index);
            break;
        case 7:
            progress(CHP7, index);
            break;
    }
}

function progress(chapterActs, index) {
    let step = chapterActs[index];
    if(step[1] === "_ACT") {
        changeMode("activity");
        document.getElementById("BG").classList.remove("unfocBG");
        document.getElementById("dialogueBox").classList.add("hidden");
        document.getElementById("dText").classList.add("hidden");
        document.getElementById("speaker").classList.add("hidden");

        document.getElementById("speaker").classList.remove("sealSpeaker");
        document.getElementById("speaker").classList.remove("swanSpeaker");
        document.getElementById("speaker").classList.remove("sysSpeaker");
        document.getElementById("speaker").classList.remove("narSpeaker");

        startActivity(step[0]);
    }
    else {
        changeMode("dialogue");
        document.getElementById("BG").classList.add("unfocBG");
        document.getElementById("dialogueBox").classList.remove("hidden");
        document.getElementById("dText").classList.remove("hidden");
        document.getElementById("dText").textContent = step[1];
        //Reminder: add a line to show correct image for correct speaker using step[0] at some point.
        document.getElementById("speaker").classList.remove("hidden")
        switch(step[0]) {
            case "Seal":
                document.getElementById("speaker").classList.add("sealSpeaker");
                break;
            case "Swan":
                document.getElementById("speaker").classList.add("swanSpeaker");
                break;
            case "SYS":
                document.getElementById("speaker").classList.add("sysSpeaker");
                break;
            case "NAR":
                document.getElementById("speaker").classList.add("narSpeaker");
                break;
        }
    }
}

document.addEventListener("click", (e) => {
    if(gameMode === "dialogue") {
        document.getElementById("speaker").classList.remove("sealSpeaker");
        document.getElementById("speaker").classList.remove("swanSpeaker");
        document.getElementById("speaker").classList.remove("sysSpeaker");
        document.getElementById("speaker").classList.remove("narSpeaker");
        incrementIndex(curChapter);
        story(curChapter);
    }
})

export function setUpChapter() {
    document.getElementById("BG").classList.remove("menu");
    document.getElementById("menuBG").classList.add("hidden");
    document.getElementById("m1").classList.add("hidden");
    document.getElementById("m2").classList.add("hidden");
    document.getElementById("m3").classList.add("hidden");
    document.getElementById("m4").classList.add("hidden");
    document.getElementById("m5").classList.add("hidden");
    document.getElementById("m6").classList.add("hidden");
    document.getElementById("m7").classList.add("hidden");
}

document.getElementById("m1").onclick = function() {
    setUpChapter();
    document.getElementById("BG").classList.add("bg1");
    selectChapter(1);
    story(1);
}

document.getElementById("m2").onclick = function() {
    setUpChapter();
    document.getElementById("BG").classList.add("bg2");
    selectChapter(2);
    story(2);
}

document.getElementById("m3").onclick = function() {
    setUpChapter();
    document.getElementById("BG").classList.add("bg3");
    selectChapter(3);
    story(3);
}

document.getElementById("m4").onclick = function() {
    setUpChapter();
    document.getElementById("BG").classList.add("bg4");    
    selectChapter(4);
    story(4);
}

document.getElementById("m5").onclick = function() {
    setUpChapter();
    document.getElementById("BG").classList.add("bg5");    
    selectChapter(5);
    story(5);
}

document.getElementById("m6").onclick = function() {
    setUpChapter();
    document.getElementById("BG").classList.add("bg6");    
    selectChapter(6);
    story(6);
}

document.getElementById("m7").onclick = function() {
    setUpChapter();
    document.getElementById("BG").classList.add("bg7");    
    selectChapter(7);
    story(7);
}