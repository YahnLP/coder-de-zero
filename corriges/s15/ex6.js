// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const demander = (x) => new Promise((ok) => setTimeout(() => ok(x), 10));
const a = Number(input()), b = Number(input());
Promise.all([demander(a), demander(b)]).then(([x, y]) => console.log(x + y));
