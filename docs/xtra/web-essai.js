// Affiche la page de l'apprenant dans un cadre et l'interroge, comme le ferait une personne.
(function () {
  "use strict";
  function cadre(code, largeur, hote) {
    return new Promise(function (ok, ko) {
      var f = document.createElement("iframe");
      f.setAttribute("sandbox", "allow-scripts allow-same-origin");
      f.title = "Ta page";
      f.style.cssText = "border:0;height:320px;width:" + (largeur ? largeur + "px" : "100%");
      var limite = setTimeout(function () { ko(new Error("La page ne se charge pas.")); }, 10000);
      f.onload = function () { clearTimeout(limite); ok(f); };
      f.srcdoc = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">' +
        "<script>window.erreurs=[];onerror=function(m){erreurs.push(String(m))};onunhandledrejection=function(e){erreurs.push(String(e.reason))};<\/script>" + code;
      hote.append(f);
    });
  }
  async function essayer(code, cas, hote) {
    var zone = document.createElement("div");
    zone.style.cssText = "position:absolute;left:-10000px;top:0;visibility:hidden";
    hote.append(zone);
    try {
      var f = await cadre(code, cas.largeur, zone), w = f.contentWindow;
      if (w.erreurs.length) throw new Error(w.erreurs[0]);
      var x = await w.eval("(async () => { const $ = s => { const e = document.querySelector(s); if (!e) throw new Error('Élément introuvable : ' + s); return e; };\n" +
        "const attendre = () => new Promise(r => setTimeout(r, 60));\n" + cas.test + "\n})()");
      if (w.erreurs.length) throw new Error(w.erreurs[0]);
      return String(x);
    } finally { zone.remove(); }
  }
  window.EssaiWeb = {essayer: essayer, apercu: function (code, hote) { return cadre(code, 0, hote); }};
})();
