// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";


const notes = input().split(" ").map(Number);
const bonnes = notes.filter((n) => n >= 10);
console.log(bonnes.length > 0 ? bonnes.join(" - ") : "aucune");
