// Vérifie une étape du projet : node essai.js <numéro> <dossier du projet>
const fs = require("fs"), os = require("os"), path = require("path");
process.removeAllListeners("warning");
const etape = Number(process.argv[2]), dossier = path.resolve(process.argv[3]);
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "projet-"));
const fichier = path.join(temp, "essai.db");
let serveur, adresse;

function attendu(ok, message) { if (!ok) throw new Error(message); }
async function demarrer() {
  if (serveur) await new Promise(r => { serveur.closeAllConnections(); serveur.close(r); });
  const creerApp = require(path.join(dossier, "serveur.js"));
  serveur = creerApp(fichier).listen(0);
  await new Promise(r => serveur.once("listening", r));
  adresse = "http://127.0.0.1:" + serveur.address().port;
}
async function appel(methode, chemin, corps, jeton) {
  const r = await fetch(adresse + chemin, {method: methode, body: corps && JSON.stringify(corps), signal: AbortSignal.timeout(5000),
    headers: {...(corps && {"Content-Type": "application/json"}), ...(jeton && {Authorization: "Bearer " + jeton})}});
  const texte = await r.text();
  let json; try { json = JSON.parse(texte); } catch (e) {}
  return {statut: r.status, texte, json};
}
function statut(r, voulu, quoi) { attendu(r.statut === voulu, quoi + " : statut " + voulu + " attendu, " + r.statut + " obtenu"); }
function base() { const {DatabaseSync} = require("node:sqlite"); return new DatabaseSync(fichier); }
function inserer(titre) { const b = base(); b.prepare("INSERT INTO livres (titre) VALUES (?)").run(titre); b.close(); }
const titres = r => Array.isArray(r.json) ? r.json.map(l => l.titre).join(" | ") : r.texte;

const ETAPES = {
  async 1() {
    let r = await appel("GET", "/");
    statut(r, 200, "GET /");
    statut(await appel("GET", "/api/livres"), 200, "GET /api/livres");
    inserer("Dune"); inserer("Emma");
    r = await appel("GET", "/api/livres");
    attendu(titres(r) === "Dune | Emma", "GET /api/livres doit lire la base : « Dune | Emma » attendu, « " + titres(r) + " » obtenu");
  },
  async 2() {
    let r = await appel("POST", "/api/livres", {titre: "L'Étranger"});
    statut(r, 201, "POST /api/livres");
    attendu(r.json?.titre === "L'Étranger" && r.json.id, "La réponse doit contenir l'id et le titre du livre créé");
    statut(await appel("POST", "/api/livres", {titre: ""}), 400, "POST avec un titre vide");
    statut(await appel("POST", "/api/livres", {}), 400, "POST sans titre");
    await demarrer();
    r = await appel("GET", "/api/livres");
    attendu(titres(r) === "L'Étranger", "Après redémarrage, le livre (et lui seul) doit être là, obtenu : « " + titres(r) + " »");
  },
  async 3() {
    const moi = {nom: "ada", mdp: "motdepasse-secret"};
    statut(await appel("POST", "/api/inscription", moi), 201, "Inscription");
    statut(await appel("POST", "/api/inscription", moi), 409, "Inscription d'un nom déjà pris");
    statut(await appel("POST", "/api/inscription", {nom: "bo", mdp: "court"}), 400, "Mot de passe de moins de 8 caractères");
    const b = base();
    const tout = b.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map(t => JSON.stringify(b.prepare('SELECT * FROM "' + t.name + '"').all())).join("");
    b.close();
    attendu(!tout.includes(moi.mdp), "Le mot de passe apparaît en clair dans la base");
    statut(await appel("POST", "/api/connexion", {nom: "ada", mdp: "faux-mot-de-passe"}), 401, "Mauvais mot de passe");
    statut(await appel("POST", "/api/connexion", {nom: "zed", mdp: moi.mdp}), 401, "Compte inconnu");
    const r = await appel("POST", "/api/connexion", moi);
    statut(r, 200, "Connexion");
    attendu(typeof r.json?.jeton === "string" && r.json.jeton.length >= 20, "La connexion doit renvoyer un jeton long et imprévisible");
  },
  async 4() {
    const jetons = {};
    for (const nom of ["ada", "bo"]) {
      await appel("POST", "/api/inscription", {nom, mdp: "motdepasse-" + nom});
      jetons[nom] = (await appel("POST", "/api/connexion", {nom, mdp: "motdepasse-" + nom})).json?.jeton;
      attendu(jetons[nom], "Termine d'abord l'étape 3");
    }
    inserer("Dune");
    statut(await appel("GET", "/api/prets"), 401, "Prêts sans connexion");
    statut(await appel("GET", "/api/prets", null, "faux"), 401, "Prêts avec un faux jeton");
    let r = await appel("POST", "/api/prets", {livre: 1}, jetons.ada);
    statut(r, 201, "Emprunter");
    const id = r.json?.id;
    statut(await appel("POST", "/api/prets", {livre: 1}, jetons.bo), 409, "Livre déjà emprunté");
    statut(await appel("POST", "/api/prets", {livre: 99}, jetons.bo), 404, "Livre inconnu");
    attendu((await appel("GET", "/api/prets", null, jetons.bo)).json?.length === 0, "Bo ne doit pas voir les prêts d'Ada");
    attendu((await appel("GET", "/api/prets", null, jetons.ada)).json?.length === 1, "Ada doit voir son prêt");
    statut(await appel("DELETE", "/api/prets/" + id, null, jetons.bo), 403, "Rendre le prêt d'une autre personne");
    statut(await appel("DELETE", "/api/prets/" + id, null, jetons.ada), 204, "Rendre son prêt");
    statut(await appel("DELETE", "/api/prets/" + id, null, jetons.ada), 404, "Rendre deux fois");
  },
  async 5() {
    const {JSDOM, VirtualConsole} = require("jsdom");
    inserer("Dune"); inserer("<b>Emma</b>");
    const page = await JSDOM.fromURL(adresse + "/", {runScripts: "dangerously", virtualConsole: new VirtualConsole(),
      beforeParse(w) { w.fetch = (u, o) => fetch(new URL(u, adresse), o); }});
    const d = page.window.document;
    const lire = () => [...d.querySelectorAll("#livres li")].map(e => e.textContent).join(" | ");
    async function jusqua(voulu, quoi) {
      for (let i = 0; i < 100 && lire() !== voulu; i++) await new Promise(r => setTimeout(r, 20));
      attendu(lire() === voulu, quoi + " : « " + voulu + " » attendu, « " + lire() + " » obtenu");
    }
    await jusqua("Dune | <b>Emma</b>", "La page doit afficher les livres de la base, tels quels");
    d.querySelector("#titre").value = "Ubik";
    const envoi = new page.window.Event("submit", {bubbles: true, cancelable: true});
    d.querySelector("#ajout").dispatchEvent(envoi);
    attendu(envoi.defaultPrevented, "Le formulaire recharge la page : appelle preventDefault()");
    await jusqua("Dune | <b>Emma</b> | Ubik", "Après l'ajout");
    attendu(d.querySelector("#titre").value === "", "Le champ doit se vider après l'ajout");
    attendu(titres(await appel("GET", "/api/livres")).endsWith("Ubik"), "Le livre ajouté doit être enregistré par l'API");
    page.window.close();
  }
};

(async () => {
  await demarrer();
  await ETAPES[etape]();
})().then(() => process.exit(0), e => { console.error(e.message.split("\n")[0]); process.exit(1); });
