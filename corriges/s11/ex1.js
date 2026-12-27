// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const age = Number(input());
if (age >= 18) {
  console.log("majeur");
} else {
  console.log("mineur");
}
