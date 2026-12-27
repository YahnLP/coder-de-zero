// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

// Ticket 2 : « Refuser une réservation quand la salle est pleine. »
const capacite = Number(input());
const inscrits = [];
for (const nom of input().split(" ")) {
  if (inscrits.length < capacite) {
    inscrits.push(nom);
    console.log(nom + " : inscrit");
  } else {
    console.log(nom + " : complet");
  }
}
