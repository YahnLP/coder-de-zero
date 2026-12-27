// Sur ton ordinateur : node outils/ts.mjs fichier.ts (ou .tsx), après « npm ci ».
import fs from "fs";
import {createRequire} from "module";
import {fileURLToPath} from "url";
import {compiler, script} from "./ts-noyau.mjs";
const require = createRequire(import.meta.url);
const ts = require("typescript");
const dossier = m => fileURLToPath(new URL("../node_modules/" + m, import.meta.url));
export const lire = f => {
  const chemin = f.startsWith("lib.") ? dossier("typescript/lib/" + f) : dossier(f);
  return fs.existsSync(chemin) && fs.statSync(chemin).isFile() ? fs.readFileSync(chemin, "utf8") : undefined;
};

export async function executer(source, nom, entree) {
  const r = compiler(ts, lire, source, nom);
  if (r.erreurs.length) { const e = r.erreurs[0]; return {erreur: (e.ligne ? "ligne " + e.ligne + " : " : "") + e.message}; }
  if (nom.endsWith(".ts")) {
    await import("../docs/xtra/js-executer.js");
    const x = await globalThis.executerJS(script(r.js), entree);
    return x.erreur ? {erreur: x.erreur.message} : {sortie: x.sortie};
  }
  const {JSDOM} = require("jsdom");
  const page = new JSDOM('<div id="r"></div>');
  for (const n of ["window", "document"]) globalThis[n] = n === "window" ? page.window : page.window.document;
  try {
    const {monter} = await import("./react-monter.mjs");
    const app = await monter(r.js, page.window.document.getElementById("r"));
    await app.agir(entree);
    const sortie = app.lire(); app.fermer();
    return {sortie};
  } catch (e) { return {erreur: e.name + ": " + e.message}; }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const fichier = process.argv[2];
  const entree = process.stdin.isTTY ? "" : fs.readFileSync(0, "utf8").replace(/\n$/, "");
  const r = await executer(fs.readFileSync(fichier, "utf8"), fichier, entree);
  if (r.erreur) { console.error(r.erreur); process.exit(1); }
  console.log(r.sortie);
}
