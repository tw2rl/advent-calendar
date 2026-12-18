import { storyIndex, CHP0, changeMode, incrementIndex, gameMode, curChapter } from "./storyData.js";
import { startActivity } from "./activities.js";

function story(chapter) {
    let index = storyIndex[chapter];
    incrementIndex(chapter);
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
        story(curChapter);
    }
})