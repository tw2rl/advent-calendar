export let gameMode = "dialogue";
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

export function incrementIndex(chapter) {
    storyIndex[chapter]++;
}

export function selectChapter(chapter) {
    curChapter = chapter;
}

export const CHP0 = {
    0: ["Seal", "Hello"],
    1: ["Seal", "I'm the seal."],
    2: ["wait", "_ACT"]
}

const CHAPTERS = {
    0: "Tutorial",
    1: "day 1 chapter name",
    2: "",
    3: "",
    4: "",
    5: "",
    6: "",
    7: ""
}