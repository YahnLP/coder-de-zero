// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

console.log("<ul>");
let ligne = input();
while (ligne !== "fin") {
  console.log(`<li>${ligne}</li>`);
  ligne = input();
}
console.log("</ul>");
