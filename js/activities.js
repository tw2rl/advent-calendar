import { story } from "./main.js";
import { changeMode, CHAPTERS, curChapter, gameMode, giftShapes, incrementIndex, resetIndex } from "./storyData.js";

export async function startActivity(activity) {
    switch (activity) {
        case "wait":
            await wait();
            endACT();
            break;
        case "startChapter":
            startChapter();
            break;
        case "endChapter":
            endChapter();
            break;
    }
}

function wait() {
    return new Promise(resolve => setTimeout(resolve, 1000));
}

function startChapter() {
    document.getElementById("startend").classList.remove("hidden");
    document.getElementById("chapterInfo").classList.remove("hidden");
    document.getElementById("chapterInfo").textContent = `Chapter ${curChapter}: ${CHAPTERS[curChapter]}`
    document.getElementById("clickToContinue").classList.remove("hidden");
    document.getElementById("startend").addEventListener("click", (e) => {
        e.stopPropagation();
        document.getElementById("startend").classList.add("hidden");
        document.getElementById("chapterInfo").classList.add("hidden");  
        document.getElementById("clickToContinue").classList.add("hidden");
        incrementIndex(curChapter);
        story(curChapter);
    }, { once: true });
}

function endChapter() {
    document.getElementById("startend").classList.remove("hidden");
    document.getElementById("chapterInfo").classList.remove("hidden");
    document.getElementById("chapterInfo").textContent = `Chapter ${curChapter}: ${CHAPTERS[curChapter]} COMPLETE!`
    document.getElementById("shapeBox").classList.remove("hidden");
    document.getElementsByClassName("shape").classList.remove("hidden");
    shapes = document.getElementsByClassName("shape").classList.remove("hidden");
    shapes[0].classList.add(giftShapes[curChapter][0]);
    shapes[0].classList.add(giftShapes[curChapter][1]);
    shapes[0].classList.add(giftShapes[curChapter][2]);
    document.getElementById("clickToContinue").classList.remove("hidden");
    document.getElementById("startend").addEventListener("click", (e) => {
        e.stopPropagation();
        document.getElementById("startend").classList.add("hidden");
        document.getElementById("chapterInfo").classList.add("hidden");  
        document.getElementById("clickToContinue").classList.add("hidden");
        document.getElementById("shapeBox").classList.add("hidden");
        document.getElementsByClassName("shape").classList.add("hidden");
        resetIndex(curChapter);
        document.getElementById("BG").classList.remove("bg0");
        document.getElementById("BG").classList.add("menu");
        document.getElementById("menuBG").classList.remove("hidden");
        document.getElementById("m2").classList.remove("hidden");
        document.getElementById("m3").classList.remove("hidden");
        document.getElementById("m4").classList.remove("hidden");
        document.getElementById("m5").classList.remove("hidden");
        document.getElementById("m6").classList.remove("hidden");
        document.getElementById("m7").classList.remove("hidden");
        changeMode("menu");
    }, { once: true });
}

function endACT() {
    incrementIndex(curChapter);
    story(curChapter);
}