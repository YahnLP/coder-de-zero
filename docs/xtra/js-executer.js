// Reproduit, dans le navigateur, ce que fait Node pour les exercices : console.log et lecture de la saisie.
(function (racine) {
  "use strict";
  function cite(s) { return "'" + s.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\n") + "'"; }
  function voir(v, dans, vus) {
    if (typeof v === "string") return dans ? cite(v) : v;
    if (typeof v === "bigint") return v + "n";
    if (typeof v === "function") return "[Function: " + (v.name || "(anonymous)") + "]";
    if (v === null || typeof v !== "object") return Object.is(v, -0) ? "-0" : String(v);
    if (v instanceof Error) return v.stack || String(v);
    if (vus.indexOf(v) >= 0) return "[Circular]";
    vus = vus.concat([v]);
    var liste = Array.isArray(v), parts, ouvre = liste ? "[" : "{", ferme = liste ? "]" : "}", titre = "";
    if (v instanceof Map) { parts = Array.from(v, function (p) { return voir(p[0], 1, vus) + " => " + voir(p[1], 1, vus); }); ouvre = "{"; ferme = "}"; titre = "Map(" + v.size + ") "; }
    else if (v instanceof Set) { parts = Array.from(v, function (x) { return voir(x, 1, vus); }); ouvre = "{"; ferme = "}"; titre = "Set(" + v.size + ") "; }
    else if (liste) parts = v.map(function (x) { return voir(x, 1, vus); });
    else {
      parts = Object.keys(v).map(function (k) { return (/^[A-Za-z_$][\w$]*$/.test(k) ? k : cite(k)) + ": " + voir(v[k], 1, vus); });
      if (v.constructor && v.constructor !== Object) titre = v.constructor.name + " ";
    }
    if (!parts.length) return titre + ouvre + ferme;
    var t = titre + ouvre + " " + parts.join(", ") + " " + ferme;
    return t.length <= 72 ? t : titre + ouvre + "\n  " + parts.join(",\n  ").replace(/\n/g, "\n  ") + "\n" + ferme;
  }
  async function executer(source, entree) {
    var lignes = [], attentes = 0;
    var ecrire = function () { lignes.push(Array.from(arguments, function (a) { return voir(a, 0, []); }).join(" ")); };
    var console_ = {log: ecrire, info: ecrire, error: function () {}, warn: function () {}};
    var require_ = function (m) {
      if (m === "fs" || m === "node:fs") return {readFileSync: function () { return entree + "\n"; }};
      throw new Error("Module indisponible dans la page : " + m);
    };
    var minuteur = function (f, ms) { attentes++; return setTimeout(function () { try { f(); } finally { attentes--; } }, ms); };
    try {
      await new Function("require", "console", "setTimeout", source + "\n//# sourceURL=exercice.js")(require_, console_, minuteur);
      do { await new Promise(function (r) { setTimeout(r, 0); }); } while (attentes > 0);
    } catch (e) {
      var pile = String(e && e.stack || ""), m = pile.match(/exercice\.js:(\d+)/) || pile.match(/<anonymous>:(\d+)/);
      // new Function ajoute deux lignes d'en-tête
      return {sortie: lignes.join("\n"), erreur: {ligne: m ? Number(m[1]) - 2 : null, message: (e && e.name || "Erreur") + ": " + (e && e.message || e)}};
    }
    return {sortie: lignes.join("\n"), erreur: null};
  }
  racine.executerJS = executer;
})(typeof self !== "undefined" ? self : globalThis);
