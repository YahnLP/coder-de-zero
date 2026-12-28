const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const lire = () => input().split(" ").filter(Boolean).map(Number);
const a = lire();
const b = lire();
const resultat = [];
let i = 0;
let j = 0;
while (i < a.length && j < b.length) {
  resultat.push(a[i] <= b[j] ? a[i++] : b[j++]);
}
console.log([...resultat, ...a.slice(i), ...b.slice(j)].join(" "));
