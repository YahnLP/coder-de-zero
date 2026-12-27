// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const v = input().split(" ").map(Number);
console.log((v.reduce((s, x) => s + x, 0) / v.length).toFixed(1));
