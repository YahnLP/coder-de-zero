// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const livres = JSON.parse(input());
for (const l of livres) if (!l.pris) console.log(l.titre);
