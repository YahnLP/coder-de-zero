// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const n = Number(input());
let total = 0;
for (let i = 1; i <= n; i++) {
  total = total + i;
}
console.log(total);
