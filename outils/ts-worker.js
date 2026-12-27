import ts from "typescript";
import FICHIERS from "libs";
import {compiler, script} from "./ts-noyau.mjs";
onmessage = e => {
  postMessage({etape: "pret"});
  const r = compiler(ts, f => FICHIERS[f], e.data.source, e.data.nom);
  if (!r.erreurs.length && e.data.nom.endsWith(".ts")) r.js = script(r.js);
  postMessage({etape: "fin", resultat: r});
};
