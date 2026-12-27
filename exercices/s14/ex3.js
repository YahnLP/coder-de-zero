// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

let clics = 0;
let action;
function quandClic(f) { action = f; }
function compter() { clics++; console.log("clic", clics); }

quandClic(compter());
action();
action();
