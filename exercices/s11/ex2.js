// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const n = input();
let total = 0;
for (let i = 1; i < n; i++) {
  total = i;
}
console.log(total);
