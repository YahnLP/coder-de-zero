// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const taches = [];
while (true) {
  const [mot, ...reste] = input().split(" ");
  const texte = reste.join(" ");
  if (mot === "quitter") break;
  if (mot === "ajouter") taches.push(texte);
  else if (mot === "chercher") {
    const t = taches.filter((x) => x.includes(texte));
    console.log(t.length ? t.join("\n") : "rien");
  }
}
