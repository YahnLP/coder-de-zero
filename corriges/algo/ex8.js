const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";
const joueurs = [];
let ligne = input();
while (ligne !== "fin") {
  const [nom, points] = ligne.split(" ");
  joueurs.push({ nom, points: Number(points) });
  ligne = input();
}
joueurs.sort((a, b) => b.points - a.points || (a.nom < b.nom ? -1 : a.nom > b.nom ? 1 : 0));
joueurs.forEach((j, i) => console.log(`${i + 1}. ${j.nom} ${j.points}`));
