const sessions = new Map([["j-ada", "ada"], ["j-bo", "bo"]]);
const notes = [
  { id: 1, auteur: "ada", texte: "Rendre Dune" },
  { id: 2, auteur: "bo", texte: "Lire Emma" },
];

async function gerer(requete) {
  const jeton = (requete.headers.get("Authorization") ?? "").replace("Bearer ", "");
  const nom = sessions.get(jeton);
  if (!nom) return new Response(null, { status: 401 });
  // DELETE /notes/1 : seul l'auteur peut supprimer (403 sinon), 404 si absente
  const chemin = new URL(requete.url).pathname;
  const rang = notes.findIndex((n) => chemin === "/notes/" + n.id);
  if (rang === -1) return new Response(null, { status: 404 });
  if (notes[rang].auteur !== nom) return new Response(null, { status: 403 });
  notes.splice(rang, 1);
  return new Response(null, { status: 204 });
}

// Ne pas modifier : envoie les requêtes de la saisie à gerer()
const saisie = require("fs").readFileSync(0, "utf8").trim().split(/\r?\n/);
async function main() {
  let jeton = "";
  for (const ligne of saisie) {
    if (ligne.startsWith("JETON ")) { jeton = ligne.slice(6); continue; }
    const [, methode, chemin, corps] = ligne.match(/^(\S+) (\S+) ?(.*)$/);
    const options = { method: methode, headers: { Authorization: "Bearer " + jeton } };
    if (corps) options.body = corps;
    const reponse = await gerer(new Request("http://site" + chemin, options));
    const texte = await reponse.text();
    if (texte.includes('"jeton"')) jeton = JSON.parse(texte).jeton;
    console.log(reponse.status + (texte ? " " + texte : ""));
  }
}
return main();
