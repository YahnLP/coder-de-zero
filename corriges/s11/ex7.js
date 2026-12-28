// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";


function calculerTotal(prix, quantite = 1) {
  return prix * quantite;
}

const prix = Number(input());
const quantite = input();
if (quantite === "-") {
  console.log(calculerTotal(prix));
} else {
  console.log(calculerTotal(prix, Number(quantite)));
}
