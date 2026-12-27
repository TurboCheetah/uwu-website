import { asciiLogo } from "./logo";
import "./style.css";

const mark = document.querySelector("#c");
if (mark instanceof HTMLElement) {
  const [before, after] = asciiLogo.split("«uwu»");
  const highlight = document.createElement("span");
  highlight.textContent = "«uwu»";
  mark.replaceChildren(before, highlight, after);
}
