// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

// Ticket 3 : « Afficher aussi les dates triées, sans changer la liste d'origine. »
const dates = input().split(" ");
const triees = [...dates].sort();
console.log("reçues : " + dates.join(" "));
console.log("triées : " + triees.join(" "));
