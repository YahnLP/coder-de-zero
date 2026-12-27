// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

// Ticket 1 : « Le total de la commande ignore les quantités. »
const commande = JSON.parse(input());
let total = 0;
for (const ligne of commande) {
  total += ligne.prix * ligne.quantite;
}
console.log(total);
