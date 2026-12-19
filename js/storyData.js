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
    0: ["hidden", "hidden", "hidden"],
    1: ["triangle", "rectangle", "triangle"],
    2: ["rectangle", "circle", "circle"],
    3: ["triangle", "triangle", "circle"],
    4: ["circle", "rectangle", "circle"],
    5: ["triangle", "rectangle", "circle"],
    6: ["rectangle", "circle", "triangle"],
    7: ["circle", "triangle", "rectangle"],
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
    2: ["Swan", "Hello"],
    3: ["Seal", "I'm the seal."],
    4: ["SYS", "System message"],
    5: ["endChapter", "_ACT"]
}

export const CHP1 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Hello"],
    3: ["Seal", "I'm the seal."],
    4: ["endChapter", "_ACT"]
}

export const CHP2 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Hello"],
    3: ["Seal", "I'm the seal."],
    4: ["endChapter", "_ACT"]
}

export const CHP3 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Hello"],
    3: ["Seal", "I'm the seal."],
    4: ["endChapter", "_ACT"]
}

export const CHP4 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Hello"],
    3: ["Seal", "I'm the seal."],
    4: ["endChapter", "_ACT"]
}

export const CHP5 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Hello"],
    3: ["Seal", "I'm the seal."],
    4: ["endChapter", "_ACT"]
}

export const CHP6 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Hello"],
    3: ["Seal", "I'm the seal."],
    4: ["endChapter", "_ACT"]
}

export const CHP7 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Hello"],
    3: ["Seal", "I'm the seal."],
    4: ["endChapter", "_ACT"]
}

export const CHAPTERS = { /*UK, Germany, Finland, Russia, Norway, US, Greenland, Estonia*/
    0: "Tutorial",
    1: "Der Anfang",
    2: "Ylitä kuilu",
    3: "",
    4: "",
    5: "",
    6: "",
    7: ""
}