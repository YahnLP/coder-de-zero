const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
function afficher(noeud, niveau = 0) {
  console.log("  ".repeat(niveau) + noeud.nom);
  for (const enfant of noeud.enfants) afficher(enfant, niveau + 1);
}
afficher(JSON.parse(input()));
