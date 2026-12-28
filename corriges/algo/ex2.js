const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const valeurs = input().split(" ").map(Number);
const cible = Number(input());
let bas = 0;
let haut = valeurs.length - 1;
let resultat = "absent";
while (bas <= haut) {
  const milieu = Math.floor((bas + haut) / 2);
  console.log(valeurs[milieu]);
  if (valeurs[milieu] === cible) {
    resultat = "trouvé";
    break;
  }
  if (valeurs[milieu] < cible) bas = milieu + 1;
  else haut = milieu - 1;
}
console.log(resultat);
