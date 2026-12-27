const livres = [{ id: 1, titre: "Dune" }, { id: 2, titre: "Emma" }];

async function gerer(requete) {
  const chemin = new URL(requete.url).pathname;
  if (requete.method === "DELETE") {
    const rang = livres.findIndex((l) => chemin === "/livres/" + l.id);
    if (rang === -1) return new Response(null, { status: 404 });
    livres.splice(rang, 1);
    return new Response(null, { status: 204 });
  }
  return Response.json(livres);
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
