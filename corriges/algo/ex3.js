const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const v = input().split(" ").map(Number);
for (let i = 0; i < v.length - 1; i++) {
  let petit = i;
  for (let j = i + 1; j < v.length; j++) {
    if (v[j] < v[petit]) petit = j;
  }
  [v[i], v[petit]] = [v[petit], v[i]];
  console.log(v.join(" "));
}
