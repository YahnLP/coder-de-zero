// Java dans la page : javac et TeaVM en WebAssembly, hébergés avec le site (vendor/java).
(function () {
  "use strict";
  var racine = new URL("..", document.currentScript.src).href, moteur = null;
  var TRADUCTIONS = [
    [/';' expected/, "il manque un point-virgule « ; »"],
    [/'\)' expected/, "il manque une parenthèse fermante « ) »"],
    [/reached end of file while parsing/, "il manque une accolade fermante « } »"],
    [/cannot find symbol/, "nom inconnu : vérifie l'orthographe, la déclaration et les import"],
    [/incompatible types: (.+) cannot be converted to (.+)/, "types incompatibles : « $1 » ne peut pas devenir « $2 »"],
    [/missing return statement/, "il manque un return"],
    [/variable (\w+) might not have been initialized/, "la variable « $1 » n'a pas encore reçu de valeur"],
    [/variable (\w+) is already defined.*/, "la variable « $1 » est déjà déclarée"]
  ];
  var PANNES = [
    [/array element access out of bounds/i, "indice en dehors du tableau (ArrayIndexOutOfBoundsException)"],
    [/divide by zero|\/ by zero/i, "division par zéro (ArithmeticException)"],
    [/dereferencing a null|null pointer/i, "on utilise une référence vide, null (NullPointerException)"],
    [/call stack|too much recursion/i, "trop d'appels empilés : la récursion ne s'arrête pas ?"]
  ];
  function traduire(texte, table) {
    for (var t of table) { var m = texte.match(t[0]); if (m) return m[0].replace(t[0], t[1]); }
    return texte;
  }
  function charger() {
    if (moteur) return moteur;
    moteur = new Promise(function (ok, ko) {
      if (window.JavaWasm) return ok();
      var s = document.createElement("script");
      s.src = racine + "vendor/java/java-wasm.iife.js"; s.onload = ok;
      s.onerror = function () { ko(new Error("Le compilateur Java n'a pas pu se charger : vérifie ta connexion.")); };
      document.head.append(s);
    }).then(function () { return window.JavaWasm.createRuntime(); });
    moteur.catch(function () { moteur = null; });
    return moteur;
  }
  function limiter(promesse, ms) {
    return new Promise(function (ok, ko) {
      var t = setTimeout(function () { ko(new Error("Le programme ne s'arrête pas (boucle infinie ?).")); }, ms);
      promesse.then(function (x) { clearTimeout(t); ok(x); }, function (e) { clearTimeout(t); ko(e); });
    });
  }
  async function verifier(source, cas, suivi) {
    suivi("Chargement de Java (environ 8 Mo la première fois)…");
    var rt = await charger();
    for (var i = 0; i < cas.length; i++) {
      var c = cas[i], r;
      suivi("Compilation et test " + (i + 1) + " sur " + cas.length + "…");
      try { r = await limiter(rt.run(source, {input: c.entree}), 30000); }
      catch (e) { rt.destroy(); moteur = null; return {ok: false, court: e.message, long: "", saisie: c.entree}; }
      if (!r.ok) {
        var m = r.error.match(/^\w+\.java:(\d+): (.*)$/m);
        if (m) return {ok: false, ligne: Number(m[1]), court: "ligne " + m[1] + " : " + traduire(m[2], TRADUCTIONS), long: r.error};
        return {ok: false, court: traduire(r.error.trim() || "le programme s'est arrêté sur une erreur", PANNES), long: "", saisie: c.entree};
      }
      var obtenu = r.output.slice(0, 20000).trimEnd();
      if (obtenu !== c.sortie) return {ok: false, court: "résultat différent", saisie: c.entree, attendu: c.sortie, obtenu: obtenu};
    }
    return {ok: true};
  }
  window.EssaiJava = {verifier: verifier};
})();
