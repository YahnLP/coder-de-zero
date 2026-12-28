const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const [depart, arrivee] = input().split(" ");
// à toi : parcours en largeur
