// CSS
import "../css/reset.css";
import "../css/style.css";
// JS
import { initGrid, createGridElement } from "../grid.js";

(function main() {
    let app = `
    ${createGridElement(initGrid())}
`;

    document.querySelector("#app").innerHTML = app;

    return 0;
})();
