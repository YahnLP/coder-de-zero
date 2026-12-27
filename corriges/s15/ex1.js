// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const eleves = JSON.parse(input());
let meilleur = eleves[0];
for (const e of eleves) {
  if (e.note > meilleur.note) meilleur = e;
}
console.log(meilleur.nom);
