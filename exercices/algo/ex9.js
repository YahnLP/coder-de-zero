const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

class Maillon {
  constructor(valeur, suivant = null) {
    this.valeur = valeur;
    this.suivant = suivant;
  }
}

function construire(valeurs) {
  let tete = null;
  for (let i = valeurs.length - 1; i >= 0; i--) {
    tete = new Maillon(valeurs[i], tete);
  }
  return tete;
}

function somme(tete) {
  // à toi : parcourir les maillons et additionner leurs valeurs
  return 0;
}

console.log(somme(construire(input().split(" ").map(Number))));
