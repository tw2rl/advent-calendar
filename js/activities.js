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
        case "multipleChoice":
            multipleChoice();
            break;
        case "spam":
            spam();
            break;
        case "spamBig":
            spamBig();
            break;
        case "inputDirection5":
            inputDirection5();
            break;
        case "inputDirection7":
            inputDirection7();
            break;
        case "portalAnim":
            portalAnim();
            break;
    }
}

function wait() {
    return new Promise(resolve => setTimeout(resolve, 1000));
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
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

async function multipleChoice() {
    let a1, a2, a3, a4, d1, d2, d3, d4 = false
    const dBox = document.getElementById("dialogueBox");
    const dText = document.getElementById("dText");
    const mc1 = document.getElementById("mc1");
    const mc2 = document.getElementById("mc2");
    const mc3 = document.getElementById("mc3");
    let i = 0;
    mc1.onclick = (e) => {
            if(i === 0) {
                a1 = false;
                d1 = true;
            }
            else if(i === 1) {
                a2 = false;
                d2 = true;
            }
            else if(i === 2) {
                a3 = true;
                d3 = true;
            }
            else if(i === 3) {
                a4 = true;
                d4 = true;
            }
        }
        mc2.onclick = (e) => {
            if(i === 0) {
                a1 = false;
                d1 = true;
            }
            else if(i === 1) {
                a2 = true;
                d2 = true;
            }
            else if(i === 2) {
                a3 = false;
                d3 = true;
            }
            else if(i === 3) {
                a4 = false;
                d4 = true;
            }
        }
        mc3.onclick = (e) => {
            if(i === 0) {
                a1 = true;
                d1 = true;
            }
            else if(i === 1) {
                a2 = false;
                d2 = true;
            }
            else if(i === 2) {
                a3 = false;
                d3 = true;
            }
            else if(i === 3) {
                a4 = false;
                d4 = true;
            }
        }
    let done = false;
    if(done === false) {
        dBox.classList.remove("hidden");
        dText.classList.remove("hidden");
        dText.textContent = "Mis on raami kuju?";
        await sleep(2000);
        dBox.classList.add("hidden");
        dText.classList.add("hidden");
        mc1.classList.remove("hidden");
        mc2.classList.remove("hidden");
        mc3.classList.remove("hidden");
        mc1.textContent = "Ruut"
        mc2.textContent = "Ring"
        mc3.textContent = "Kaar"
        await sleep(5000);
        i++;

        dBox.classList.remove("hidden");
        dText.classList.remove("hidden");
        dText.textContent = "Mis on piisavalt tugev toiteallikas?";
        await sleep(2000);
        dBox.classList.add("hidden");
        dText.classList.add("hidden");
        mc1.textContent = "Söegeneraator";
        mc2.textContent = "Ilkanoomiumreaktor";
        mc3.textContent = "Tuumareaktor";
        await sleep(5000);
        i++;

        dBox.classList.remove("hidden");
        dText.classList.remove("hidden");
        dText.textContent = "Mida on vaja, et stabilisaatorid oleksid korras?";
        await sleep(2000);

        dBox.classList.add("hidden");
        dText.classList.add("hidden");
        mc1.textContent = "Kombinatsioon on õige.";
        mc2.textContent = "Õige kuju.";
        mc3.textContent = "Piisavalt uued.";
        await sleep(5000);
        i++;

        dBox.classList.remove("hidden");
        dText.classList.remove("hidden");
        dText.textContent = "Mis on õige käivitusmehhanism?";
        await sleep(2000);
        dBox.classList.add("hidden");
        dText.classList.add("hidden");
        mc1.textContent = "Nupp";
        mc2.textContent = "Häälepõhine mehhanism";
        mc3.textContent = "Automaatne";
        await sleep(5000);

        if(a1 === true && a2 === true && a3 === true && a4 === true) {
            done = true;
            mc1.classList.add("hidden");
            mc2.classList.add("hidden");
            mc3.classList.add("hidden");
            endACT();
        }
        else {
            a1, a2, a3, a4 = false;
            d1, d2, d3, d4 = false;

        }
    }
}

function spam() {
    const button = document.getElementById("mc2");
    button.classList.remove("hidden");

    let i = 25;
    button.textContent = `${i}`;

    button.onclick = (e) => {
        e.stopPropagation();
        i--;
        button.textContent = `${i}`;
        if(i === 0) {
            button.classList.add("hidden");
            endACT();
            button.onclick = null;
        }
    }
}

function inputDirection5() {
    const CORRECT = "→↓↑←←↓→→→↑→↓↓←↑";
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
            dText.textContent = "See ei tundu sulle õige. Tundub, et Hüljes tegi oma kombinatsioonis vea. Õige tundub olevat: →↓↑←←↓→→→↑→↓↓←↑.";
            }
        }
    }

    touch.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
    }
}

function inputDirection7() {
    const CORRECT = "→→↑↓→←←↑↑→←↓↑↓↓↑↓→←←";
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
            dText.textContent = "See ei tundu sulle õige. Stabilisaatorid olid asetatud: ←←↓↑←→→↓↓←→↑↓↑↑↓↑←→→.";
            }
        }
    }

    touch.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
    }
}

function spamBig() {
    const button = document.getElementById("mc2");
    button.classList.remove("hidden");

    let i = 100;
    button.textContent = `${i}`;

    button.onclick = (e) => {
        e.stopPropagation();
        i--;
        button.textContent = `${i}`;
        if(i === 0) {
            button.classList.add("hidden");
            endACT();
            button.onclick = null;
        }
    }
}

async function portalAnim() {
    const BG = document.getElementById("BG");
    const VIDEO = document.getElementById("portalVideo");
    BG.classList.add("videoBG");
    await sleep(3000);
    VIDEO.classList.remove("hidden");
    VIDEO.currentTime = 0;
    try {
        await VIDEO.play();
    }
    catch (err) {
        console.warn("Playback blocked", err);
    }

    VIDEO.addEventListener("ended", async (e) => {
        VIDEO.classList.add("hidden");
        await sleep(3000);
        BG.classList.remove("videoBG");
        endACT();
    })
}

//MAP PUZZLE: WWWWDSSDWW
//            ↑↑↑↑→↓↓→↑↑