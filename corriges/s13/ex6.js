// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const t = input();
console.log(t.startsWith("!") ? `<p class="alerte">${t.slice(1)}</p>` : `<p>${t}</p>`);
