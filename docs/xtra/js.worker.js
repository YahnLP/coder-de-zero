importScripts("js-executer.js");
onmessage = async function (e) {
  var d = e.data;
  postMessage({etape: "pret"});
  for (var c of d.cas) {
    var r = await executerJS(d.source, c.entree);
    if (r.erreur) return postMessage({etape: "fin", resultat: {ok: false, ligne: r.erreur.ligne, court: (r.erreur.ligne ? "ligne " + r.erreur.ligne + " : " : "") + r.erreur.message, long: "", saisie: c.entree}});
    if (r.sortie.trimEnd() !== c.sortie) return postMessage({etape: "fin", resultat: {ok: false, court: "résultat différent", saisie: c.entree, attendu: c.sortie, obtenu: r.sortie.trimEnd()}});
  }
  postMessage({etape: "fin", resultat: {ok: true}});
};
