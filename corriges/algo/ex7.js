const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const file = [];
let ligne = input();
while (ligne !== "fin") {
  if (ligne === "servir") console.log(file.length ? file.shift() : "personne");
  else file.push(ligne.split(" ")[1]);
  ligne = input();
}
console.log(file.length);
