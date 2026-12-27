// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

function estPair(n) {
  return n % 2 === 0;
}

const n = Number(input());
console.log(estPair(n) ? "pair" : "impair");
