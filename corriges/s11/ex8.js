// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";


const jour = input();
switch (jour) {
  case "samedi":
  case "dimanche":
    console.log("repos");
    break;
  default:
    console.log("travail");
}
