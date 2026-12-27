// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

const stock = new Map();
let ligne = input();
while (ligne !== "fin") {
  const [article, q] = ligne.split(" ");
  stock.set(article, (stock.get(article) ?? 0) + Number(q));
  ligne = input();
}
for (const article of [...stock.keys()].sort()) {
  console.log(article, stock.get(article));
}
