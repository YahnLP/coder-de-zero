const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const v = input().split(" ").map(Number);
for (let i = 1; i < v.length; i++) {
  const valeur = v[i];
  let j = i - 1;
  while (j >= 0 && v[j] > valeur) {
    v[j + 1] = v[j];
    j--;
  }
  v[j + 1] = valeur;
  console.log(v.join(" "));
}
