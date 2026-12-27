// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

let valeur = 0;
let c = input();
while (c !== "fin") {
  if (c === "plus") valeur++;
  else if (c === "moins") valeur = Math.max(0, valeur - 1);
  else if (c === "zero") valeur = 0;
  c = input();
}
console.log(valeur);
