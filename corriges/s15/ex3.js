// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const demander = (x) => new Promise((ok) => setTimeout(() => ok(x * 2), 10));

async function principal() {
  const r = await demander(Number(input()));
  console.log("réponse", r);
}
principal();
