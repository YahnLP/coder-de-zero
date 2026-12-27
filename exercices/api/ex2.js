const livres = [];

async function gerer(requete) {
  // POST /livres avec {"titre": "..."} : 201 et le livre créé ; titre absent ou vide : 400
  const donnees = await requete.json();
  livres.push(donnees);
  return Response.json(donnees);
}

// Ne pas modifier : envoie les requêtes de la saisie à gerer()
const saisie = require("fs").readFileSync(0, "utf8").trim().split(/\r?\n/);
async function main() {
  let jeton = "";
  for (const ligne of saisie) {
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
