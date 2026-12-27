// Python tourne à part : une boucle infinie ne bloque pas la page.
import {loadPyodide} from "../vendor/pyodide/pyodide.mjs";
var pret = (async function () {
  var base = new URL("../vendor/", self.location.href).href;
  var py = await loadPyodide({indexURL: base + "pyodide/"});
  var liste = await (await fetch(base + "roues/liste.json")).json();
  for (var f of liste) py.unpackArchive(await (await fetch(base + "roues/" + f)).arrayBuffer(), "zip", {extractDir: py.runPython("import site; site.getsitepackages()[0]")});
  py.FS.mkdirTree("/atelier");
  for (var n of ["aide.py", "atelier.py"]) py.FS.writeFile("/atelier/" + n, await (await fetch(new URL(n, self.location.href))).text());
  py.runPython("import sys; sys.path.insert(0, '/atelier'); import importlib; importlib.invalidate_caches(); import atelier");
  return py.pyimport("atelier");
})();
onmessage = async function (e) {
  var d = e.data;
  try {
    var atelier = await pret;
    postMessage({etape: "pret"});
    var r = d.action === "pas" ? atelier.pas_a_pas(d.source, d.nom, d.entree) : atelier.verifier(d.source, d.nom, JSON.stringify(d.cas));
    postMessage({etape: "fin", resultat: JSON.parse(r)});
  } catch (err) { postMessage({etape: "panne", message: String(err && err.message || err)}); }
};
