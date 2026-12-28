const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const v = input().split(" ").map(Number);
// à toi : affiche v.join(" ") après chaque passage
