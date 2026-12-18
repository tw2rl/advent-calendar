export let gameMode = "menu";
export let curChapter = 0;

export function changeMode(mode) {
    gameMode = mode;
}

export let storyIndex = {
    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0
}

export let giftShapes = {
    0: ["rectangle", "triangle", "circle"],
    1: "",
    2: "",
    3: "",
    4: "",
    5: "",
    6: "",
    7: ""
}

export function incrementIndex(chapter) {
    storyIndex[chapter]++;
}

export function resetIndex(chapter) {
    storyIndex[chapter] = 0;
}

export function selectChapter(chapter) {
    curChapter = chapter;
}

export const CHP0 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Hello"],
    3: ["Seal", "I'm the seal."],
    4: ["endChapter", "_ACT"]
}

export const CHAPTERS = {
    0: "Tutorial",
    1: "day 1 chapter name",
    2: "",
    3: "",
    4: "",
    5: "",
    6: "",
    7: ""
}