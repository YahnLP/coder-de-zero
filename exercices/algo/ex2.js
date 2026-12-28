const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const valeurs = input().split(" ").map(Number);
const cible = Number(input());
// à toi
