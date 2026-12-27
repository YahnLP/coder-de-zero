const stock = [
  { nom: "clavier", quantite: 4 },
  { nom: "souris", quantite: 0 },
];
const cherche = input();
const article = stock.find((a) => a.nom === cherche);
console.log(article.quantite);
