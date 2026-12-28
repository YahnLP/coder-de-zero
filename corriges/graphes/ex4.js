const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
function inserer(noeud, v) {
  if (!noeud) return { v, g: null, d: null };
  if (v < noeud.v) noeud.g = inserer(noeud.g, v);
  else if (v > noeud.v) noeud.d = inserer(noeud.d, v);
  return noeud;
}
const prefixe = (n) => (n ? [n.v, ...prefixe(n.g), ...prefixe(n.d)] : []);
const infixe = (n) => (n ? [...infixe(n.g), n.v, ...infixe(n.d)] : []);
let racine = null;
for (const v of input().split(" ").map(Number)) racine = inserer(racine, v);
console.log(prefixe(racine).join(" "));
console.log(infixe(racine).join(" "));
