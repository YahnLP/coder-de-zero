const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const nombres = input().split(" ").map(Number);
let meilleur = 0;
for (let i = 1; i < nombres.length; i++) {
  if (nombres[i] > nombres[meilleur]) meilleur = i;
}
console.log(nombres[meilleur], meilleur + 1);
