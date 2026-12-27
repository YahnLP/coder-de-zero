// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const gens = [];
let l = input();
while (l !== "fin") {
  const [nom, age] = l.split(" ");
  gens.push({ nom, age: Number(age) });
  l = input();
}
gens.sort((a, b) => b.age - a.age);
console.log(gens[0].nom);
