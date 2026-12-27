const stock = [
  { nom: "clavier", quantite: 4 },
  { nom: "souris", quantite: 0 },
];
const cherche = input();
const article = stock.find((a) => a.nom === cherche);
if (article === undefined) {
  console.log("inconnu");
} else {
  console.log(article.quantite);
}
