// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";


const retrait = new Date(input());
retrait.setUTCDate(retrait.getUTCDate() + 7);
console.log(retrait.toISOString().slice(0, 10));
