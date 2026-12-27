// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

let total = 0;
let n = Number(input());
while (n !== 0) {
  total += n;
  n = Number(input());
}
console.log(total);
