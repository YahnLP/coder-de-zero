// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

let l = input();
while (l !== "fin") {
  const [n, v] = l.split(" ");
  console.log(`<tr><td>${n}</td><td>${v}</td></tr>`);
  l = input();
}
