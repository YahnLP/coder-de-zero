// Vérifie que l'exécuteur du navigateur accepte tous les corrigés (comme verifier.py).
import fs from "fs";
import {executer as executerTs} from "./ts.mjs";
import {loadPyodide} from "../node_modules/pyodide/pyodide.mjs";
await import("../docs/xtra/js-executer.js");
const {runClang} = await import("@yowasp/clang");
const c_ = await import("../docs/xtra/c-executer.mjs");
const py = await loadPyodide();
await py.loadPackage("sqlite3").catch(() => {});
py.FS.mkdirTree("/atelier");
py.FS.writeFile("/atelier/aide.py", fs.readFileSync("aide.py", "utf8"));
py.FS.writeFile("/atelier/atelier.py", fs.readFileSync("docs/xtra/atelier.py", "utf8"));
py.runPython("import sys; sys.path.insert(0, '/atelier'); import importlib; importlib.invalidate_caches(); import atelier");
const atelier = py.pyimport("atelier");
let n = 0, ko = 0;
for (const d of fs.readdirSync("exercices").sort()) {
  if (!fs.existsSync(`exercices/${d}/tests.json`)) continue; // projets libres
  const tests = JSON.parse(fs.readFileSync(`exercices/${d}/tests.json`));
  for (const [ex, cas] of Object.entries(tests)) for (const ext of ["py", "js", "sql", "ts", "tsx", "c"]) {
    const f = `corriges/${d}/${ex}.${ext}`;
    if (!fs.existsSync(f)) continue;
    const code = fs.readFileSync(f, "utf8"); let ok, detail;
    if (ext === "js") {
      ok = true;
      for (const c of cas) { const r = await globalThis.executerJS(code, c.entree); if (r.erreur || r.sortie.trimEnd() !== c.sortie) { ok = false; detail = JSON.stringify(r) + " attendu " + c.sortie; break; } }
    } else if (ext === "ts" || ext === "tsx") {
      // Une page neuve par essai, comme avec verifier.py
      ok = true;
      for (const c of cas) { const r = await executerTs(code, f, c.entree); if (r.erreur || r.sortie.trimEnd() !== c.sortie) { ok = false; detail = JSON.stringify(r) + " attendu " + c.sortie; break; } }
    } else if (ext === "c") {
      const r = c_.juger(await c_.compiler(runClang, code), cas); ok = r.ok && !r.avertissements.length; detail = JSON.stringify(r);
    } else { const r = JSON.parse(atelier.verifier(code, `${ex}.${ext}`, JSON.stringify(cas))); ok = r.ok; detail = r.court; }
    n++; if (!ok) { ko++; console.log(f, detail.slice(0, 300)); }
  }
}
console.log(n, "corrigés essayés,", ko, "refusés");
process.exit(ko ? 1 : 0);
