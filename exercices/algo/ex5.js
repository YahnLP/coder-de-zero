const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const lire = () => input().split(" ").filter(Boolean).map(Number);
const a = lire();
const b = lire();
// à toi
