const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const arbre = JSON.parse(input());
const taille = (n) => 1 + n.enfants.reduce((s, e) => s + taille(e), 0);
const hauteur = (n) => 1 + Math.max(0, ...n.enfants.map(hauteur));
console.log(taille(arbre), hauteur(arbre));
