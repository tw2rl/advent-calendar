import { setUpChapter, story } from "./main.js";
import { selectChapter } from "./storyData.js";

const activated = false;

if(activated === true) {
    setUpChapter();
    document.getElementById("BG").classList.add("bg0");
    selectChapter(0);
    story(0);
}