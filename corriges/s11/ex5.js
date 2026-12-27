// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const a = Number(input());
console.log(a % 400 === 0 || (a % 4 === 0 && a % 100 !== 0) ? "oui" : "non");
