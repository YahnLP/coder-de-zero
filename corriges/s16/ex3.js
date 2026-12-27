// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const taches = [];
while (true) {
  const [mot, ...reste] = input().split(" ");
  if (mot === "quitter") break;
  if (mot === "ajouter") taches.push(reste.join(" "));
  else if (mot === "compter") console.log(taches.length);
}
