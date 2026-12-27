// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const pile = [];
let l = input();
while (l !== "fin") {
  const [c, x] = l.split(" ");
  if (c === "ajouter") pile.push(x);
  else if (c === "annuler") pile.pop();
  l = input();
}
console.log(pile.join(" "));
