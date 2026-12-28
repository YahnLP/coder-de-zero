const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const [depart, arrivee] = input().split(" ");
const voisins = {};
let ligne = input();
while (ligne !== "fin") {
  const [a, b] = ligne.split(" ");
  (voisins[a] ??= []).push(b);
  (voisins[b] ??= []).push(a);
  ligne = input();
}
const venuDe = new Map([[depart, null]]);
const file = [depart];
while (file.length) {
  const ville = file.shift();
  for (const v of (voisins[ville] ?? []).sort()) {
    if (!venuDe.has(v)) {
      venuDe.set(v, ville);
      file.push(v);
    }
  }
}
if (!venuDe.has(arrivee)) {
  console.log("aucun");
} else {
  const chemin = [];
  for (let v = arrivee; v !== null; v = venuDe.get(v)) chemin.unshift(v);
  console.log(chemin.join(" "));
}
