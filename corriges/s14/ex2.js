// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const s = input().trim();
if (s === "") console.log("vide");
else if (s.length > 20) console.log("trop long");
else console.log("ok");
