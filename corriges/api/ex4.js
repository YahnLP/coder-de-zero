// Fourni : empreinte lente et salée d'un mot de passe (Web Crypto)
async function empreinte(motDePasse, sel) {
  const texte = new TextEncoder();
  const cle = await crypto.subtle.importKey("raw", texte.encode(motDePasse), "PBKDF2", false, [
    "deriveBits",
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: texte.encode(sel), iterations: 10000 },
    cle,
    256,
  );
  return Array.from(new Uint8Array(bits), (o) => o.toString(16).padStart(2, "0")).join("");
}

const comptes = new Map();
const sessions = new Map(); // jeton -> nom

async function gerer(requete) {
  const chemin = new URL(requete.url).pathname;
  const { nom, mdp } = await requete.json();
  if (chemin === "/inscription") {
    const sel = crypto.randomUUID();
    comptes.set(nom, { sel, hache: await empreinte(mdp, sel) });
    return new Response(null, { status: 201 });
  }
  const compte = comptes.get(nom);
  if (!compte || (await empreinte(mdp, compte.sel)) !== compte.hache) {
    return Response.json({ erreur: "identifiants refusés" }, { status: 401 });
  }
  const jeton = crypto.randomUUID();
  sessions.set(jeton, nom);
  return Response.json({ jeton });
}

// Ne pas modifier : contrôle que rien n'est gardé en clair
const enClair = () => JSON.stringify([...comptes]).includes("secret123");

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
    console.log(
      reponse.status + (texte.includes('"jeton"') ? " connecté" : texte ? " " + texte : ""),
    );
  }
  if (typeof enClair === "function" && enClair()) console.log("mot de passe en clair !");
}
return main();
