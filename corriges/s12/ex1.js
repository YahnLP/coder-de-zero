// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const n = Number(input());
const mots = [];
for (let i = 0; i < n; i++) {
  mots.push(input());
}
for (let i = n - 1; i >= 0; i--) {
  console.log(mots[i]);
}
