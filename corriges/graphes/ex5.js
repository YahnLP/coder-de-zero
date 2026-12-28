const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const voisins = new Map();
const ajouter = (a, b) => {
  if (!voisins.has(a)) voisins.set(a, new Set());
  voisins.get(a).add(b);
};
let ligne = input();
while (ligne !== "fin") {
  const [a, b] = ligne.split(" ");
  ajouter(a, b);
  ajouter(b, a);
  ligne = input();
}
for (const ville of [...voisins.keys()].sort()) {
  console.log(ville + ":", [...voisins.get(ville)].sort().join(" "));
}
