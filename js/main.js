import { storyIndex, CHP0, changeMode, incrementIndex, gameMode, curChapter, selectChapter } from "./storyData.js";
import { startActivity } from "./activities.js";

export function story(chapter) {
    let index = storyIndex[chapter];
    switch(chapter) {
        case 0:
            progress(CHP0, index);
    }
}

function progress(chapterActs, index) {
    let step = chapterActs[index];
    if(step[1] === "_ACT") {
        changeMode("activity");
        document.getElementById("BG").classList.remove("unfocBG");
        document.getElementById("dialogueBox").classList.add("hidden");
        document.getElementById("dText").classList.add("hidden");
        startActivity(step[0]);
    }
    else {
        changeMode("dialogue");
        document.getElementById("BG").classList.add("unfocBG");
        document.getElementById("dialogueBox").classList.remove("hidden");
        document.getElementById("dText").classList.remove("hidden");
        document.getElementById("dText").textContent = step[1];
        //Reminder: add a line to show correct image for correct speaker using step[0] at some point.
    }
}

document.addEventListener("click", (e) => {
    if(gameMode === "dialogue") {
        incrementIndex(curChapter);
        story(curChapter);
    }
})

document.getElementById("m1").onclick = function() {
    document.getElementById("BG").classList.add("bg0")
    document.getElementById("BG").classList.remove("menu")
    document.getElementById("menuBG").classList.add("hidden")
    document.getElementById("m2").classList.add("hidden")
    document.getElementById("m3").classList.add("hidden")
    document.getElementById("m4").classList.add("hidden")
    document.getElementById("m5").classList.add("hidden")
    document.getElementById("m6").classList.add("hidden")
    document.getElementById("m7").classList.add("hidden")
    selectChapter(0);
    story(0); //change to 1 later
}