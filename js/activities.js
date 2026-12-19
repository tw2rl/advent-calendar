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
        case "confirmContinue":
            confirmContinue();
            break;
        case "inputDirection":
            inputDirection();
            break;
    }
}

function wait() {
    return new Promise(resolve => setTimeout(resolve, 1000));
}

function startChapter() {
    document.getElementById("startend").classList.remove("hidden");
    document.getElementById("chapterInfo").classList.remove("hidden");
    document.getElementById("chapterInfo").textContent = `Peatükk ${curChapter}: ${CHAPTERS[curChapter]}`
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
    document.getElementById("clickToContinue").classList.remove("hidden");
    document.getElementById("chapterInfo").classList.remove("hidden");
    document.getElementById("chapterInfo").textContent = `Peatükk ${curChapter}: ${CHAPTERS[curChapter]} TEHTUD!`;
    document.getElementById("shapeBox").classList.remove("hidden");
    const shapes = document.getElementsByClassName("shape")
    let i = 0;
    for (const shape of shapes) {
        shape.classList.remove("hidden");
        shape.classList.add(giftShapes[curChapter][i])
        i++;
    }
    i = 0;
    document.getElementById("startend").addEventListener("click", (e) => {
        e.stopPropagation();
        document.getElementById("startend").classList.add("hidden");
        document.getElementById("chapterInfo").classList.add("hidden");  
        document.getElementById("clickToContinue").classList.add("hidden");
        document.getElementById("shapeBox").classList.add("hidden");
        for (const shape of shapes) {
        shape.classList.add("hidden");
        shape.classList.remove(giftShapes[curChapter][i])
        i++;
    }
        resetIndex(curChapter);
        document.getElementById("BG").classList.remove("bg0");
        document.getElementById("BG").classList.add("menu");
        document.getElementById("menuBG").classList.remove("hidden");
        document.getElementById("m1").classList.remove("hidden");
        document.getElementById("m2").classList.remove("hidden");
        document.getElementById("m3").classList.remove("hidden");
        document.getElementById("m4").classList.remove("hidden");
        document.getElementById("m5").classList.remove("hidden");
        document.getElementById("m6").classList.remove("hidden");
        document.getElementById("m7").classList.remove("hidden");
        changeMode("menu");
    }, { once: true });
}

function confirmContinue() {
    document.getElementById("confirmBox").classList.remove("hidden");
    document.getElementById("confirmBox").onclick = (e) => {
        e.stopPropagation();
        document.getElementById("confirmBox").classList.add("hidden");
        endACT();
    }
}

function inputDirection() {
    const CORRECT = "↑↑↑↑→↓↓→↑↑";
    let answer = "";
    const touch = document.getElementById("inputScreen");
    const BG = document.getElementById("BG");
    const textBackground = document.getElementById("dialogueBox");
    const text = document.getElementById("dText");
    let startX = null;
    let startY = null;

    textBackground.classList.remove("hidden");
    text.classList.remove("hidden");
    BG.classList.add("unfocBG");
    touch.classList.remove("hidden");

    text.textContent = "";

    touch.onpointerdown = (e) => {
        e.stopPropagation();
        startX = e.clientX;
        startY = e.clientY;
    }
    
    touch.onpointerup = (e) => {
        e.stopPropagation();
        if (startX === null || startY === null) return;
        let dX = e.clientX - startX;
        let dY = e.clientY - startY;
        const minDist = 50;

        if (Math.hypot(dX, dY) < minDist) return;
        const dir = Math.abs(dX) > Math.abs(dY);
        if(dir) {
            if(dX > 0) {
                answer += "→";
            }
            else {
                answer += "←";
            }
        }
        else {
            if(dY < 0) {
                answer += "↑";
            }
            else {
                answer += "↓";
            }
        }
        dText.textContent = answer;

        if(answer.length === CORRECT.length) {
            if(answer === CORRECT) {
            touch.onpointerdown = null;
            touch.onpointerup = null;
            let startX = null;
            let startY = null;
            textBackground.classList.add("hidden");
            text.classList.add("hidden");
            BG.classList.remove("unfocBG");
            touch.classList.add("hidden");
            endACT();
            }
            else {
            answer = "";
            dText.textContent = "Se ei tundu sulle õige. Peaks uuesti algusest proovima.";
            }
        }
    }

    touch.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
    }
}

function endACT() {
    incrementIndex(curChapter);
    story(curChapter);
}

//MAP PUZZLE: WWWWDSSDWW
//            ↑↑↑↑→↓↓→↑↑