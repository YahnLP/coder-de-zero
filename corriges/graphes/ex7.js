const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const voisins = new Map();
let ligne = input();
while (ligne !== "fin") {
  const noms = ligne.split(" ");
  for (const n of noms) if (!voisins.has(n)) voisins.set(n, []);
  if (noms.length === 2) {
    voisins.get(noms[0]).push(noms[1]);
    voisins.get(noms[1]).push(noms[0]);
  }
  ligne = input();
}
// Chaque personne non vue démarre un nouveau groupe, exploré avec une pile
const vus = new Set();
const groupes = [];
for (const depart of [...voisins.keys()].sort()) {
  if (vus.has(depart)) continue;
  const groupe = [];
  const pile = [depart];
  vus.add(depart);
  while (pile.length) {
    const x = pile.pop();
    groupe.push(x);
    for (const v of voisins.get(x)) {
      if (!vus.has(v)) {
        vus.add(v);
        pile.push(v);
      }
    }
  }
  groupes.push(groupe.sort());
}
console.log(groupes.length);
for (const g of groupes) console.log(g.join(" "));
