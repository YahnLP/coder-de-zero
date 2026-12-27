// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const taches = [];
while (true) {
  const [mot, ...reste] = input().split(" ");
  if (mot === "quitter") break;
  if (mot === "ajouter") taches.push(reste.join(" "));
  else if (mot === "lister") taches.forEach((t, i) => console.log(i + 1, t));
  else if (mot === "terminer") {
    const n = Number(reste[0]);
    if (Number.isInteger(n) && n >= 1 && n <= taches.length) taches.splice(n - 1, 1);
    else console.log("erreur");
  }
}
