// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";


const mots = input().split(" ");
const differents = new Set(mots);
const longueur = mots.reduce((total, mot) => total + mot.length, 0);
console.log(differents.size + " " + longueur);
