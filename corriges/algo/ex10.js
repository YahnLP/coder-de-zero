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

function inserer(tete, valeur) {
  // Plus petite que la première : elle devient la tête
  if (tete === null || valeur < tete.valeur) {
    return new Maillon(valeur, tete);
  }
  let courant = tete;
  while (courant.suivant !== null && courant.suivant.valeur < valeur) {
    courant = courant.suivant;
  }
  courant.suivant = new Maillon(valeur, courant.suivant);
  return tete;
}

const tete = construire(input().split(" ").map(Number));
let courant = inserer(tete, Number(input()));
while (courant !== null) {
  console.log(courant.valeur);
  courant = courant.suivant;
}
