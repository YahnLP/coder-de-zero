// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";


// Écris calculerTotal(prix, quantite) : la quantité vaut 1 par défaut.
const prix = Number(input());
const quantite = input();
