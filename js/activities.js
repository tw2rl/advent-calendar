import { story } from "./main.js";
import { CHAPTERS, curChapter, incrementIndex } from "./storyData.js";

export function startActivity(activity) {
    switch (activity) {
        case "wait":
            wait();
            endACT();
            break;
        case "startChapter":
            startChapter();
            break;
    }
}

function wait() {
    return new Promise(resolve => setTimeout(resolve, 1000));
}

function startChapter() {
    document.getElementById("startend").classList.remove("hidden");
    document.getElementById("chapterNum").classList.remove("hidden");
    document.getElementById("chapterNum").textContent = `Chapter ${curChapter}: ${CHAPTERS[curChapter]}`
    document.getElementById("clickToContinue").classList.remove("hidden");
    document.getElementById("startend").addEventListener("click", (e) => {
        e.stopPropagation();
        document.getElementById("startend").classList.add("hidden");
        document.getElementById("chapterNum").classList.add("hidden");  
        document.getElementById("clickToContinue").classList.add("hidden");
        incrementIndex(curChapter);
        story(curChapter);
    })
    
}

function endChapter() {
    
}

function endACT() {
    incrementIndex(curChapter);
    story(curChapter);
}