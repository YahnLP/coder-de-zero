// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

let allumee = false;
let c = input();
while (c !== "fin") {
  if (c === "clic") allumee = !allumee;
  c = input();
}
console.log(allumee ? "allumee" : "eteinte");
