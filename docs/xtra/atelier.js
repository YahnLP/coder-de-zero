// Atelier : écrire, lancer et faire vérifier ses exercices sans rien installer.
(function () {
  "use strict";
  var racine = new URL("..", document.currentScript.src).href;
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
  var bouton = function (x, c) { var b = el("button", "jeu-bouton" + (c ? " " + c : ""), x); b.type = "button"; return b; };
  function garder(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function relire(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var charges = {};
  function script(url) {
    return charges[url] = charges[url] || new Promise(function (ok, ko) { var s = el("script"); s.src = url; s.onload = ok; s.onerror = ko; document.head.append(s); });
  }
  var ouvriers = {};
  function demander(lang, message, suivi) {
    var nom = lang === "py" || lang === "sql" ? "python" : lang;
    return new Promise(function (ok, ko) {
      var w = ouvriers[nom] = ouvriers[nom] || new Worker(racine + (nom === "ts" ? "vendor/" : "xtra/") + nom + ".worker.js", nom === "python" || nom === "c" ? {type: "module"} : {});
      var limite;
      function fin() { clearTimeout(limite); w.onmessage = w.onerror = null; }
      function arreter(texte) { fin(); w.terminate(); delete ouvriers[nom]; ko(new Error(texte)); }
      // Chargement long la première fois, exécution courte ensuite
      var trop = function () { arreter("Le chargement est trop long : vérifie ta connexion."); };
      limite = setTimeout(trop, nom === "c" ? 300000 : 90000);
      w.onmessage = function (e) {
        if (e.data.etape === "pret") { clearTimeout(limite); suivi("Exécution…"); limite = setTimeout(function () { arreter("Le programme ne s'arrête pas (boucle infinie ?)."); }, 15000); }
        else if (e.data.etape === "charge") suivi("Chargement du compilateur C : " + e.data.part + " %");
        else if (e.data.etape === "panne") arreter("Panne de l'atelier : " + e.data.message);
        else { fin(); ok(e.data.resultat); }
      };
      w.onerror = function () { arreter("L'atelier n'a pas pu démarrer : vérifie ta connexion."); };
      w.postMessage(message);
    });
  }
  function bloc(titre, texte) { var d = el("div"); d.append(el("small", "", titre), el("pre", "", texte === "" ? "(rien)" : texte)); return d; }
  var NOMS = {c: "C", java: "Java", py: "Python", js: "JavaScript", sql: "SQL", ts: "TypeScript", tsx: "React (TypeScript)", html: "Page web"};

  // TypeScript et React : les types sont vérifiés à part, puis le programme s'exécute.
  function compiler(source, nom, suivi) {
    return demander("ts", {source: source, nom: nom}, suivi);
  }
  async function jouer(js, cas, hote) {
    var zone = el("div"); zone.hidden = true; hote.append(zone);
    try {
      var app = await window.Apercu.monter(js, zone);
      try { await app.agir(cas.entree); return app.lire(); } finally { app.fermer(); }
    } finally { zone.remove(); }
  }
  async function verifierTs(source, nom, cas, suivi, hote) {
    var r = await compiler(source, nom, suivi);
    if (r.erreurs.length) {
      var e = r.erreurs[0];
      return {ok: false, ligne: e.ligne, court: (e.ligne ? "ligne " + e.ligne + " : " : "") + e.message, long: ""};
    }
    if (nom.slice(-3) === ".ts") return demander("js", {action: "verifier", source: r.js, nom: nom, cas: cas}, suivi).then(function (x) { delete x.ligne; return x; });
    await script(racine + "vendor/react.js");
    for (var c of cas) {
      try {
        var obtenu = (await jouer(r.js, c, hote)).trimEnd();
        if (obtenu !== c.sortie) return {ok: false, court: "résultat différent", saisie: c.entree, attendu: c.sortie, obtenu: obtenu};
      } catch (x) { return {ok: false, court: x.name + " : " + x.message, long: "", saisie: c.entree}; }
    }
    return {ok: true};
  }

  async function verifierWeb(source, cas, hote) {
    await script(racine + "xtra/web-essai.js");
    for (var c of cas) {
      try {
        var obtenu = await window.EssaiWeb.essayer(source, c, hote);
        if (obtenu !== c.sortie) return {ok: false, court: "résultat différent", situation: c.entree, attendu: c.sortie, obtenu: obtenu};
      } catch (x) { return {ok: false, court: x.message, long: "", situation: c.entree}; }
    }
    return {ok: true};
  }

  async function verifierJava(source, cas, suivi) {
    await script(racine + "xtra/java-essai.js");
    return window.EssaiJava.verifier(source, cas, suivi);
  }

  function atelier(dossier, ex, info, total) {
    var boite = el("div", "atelier"), ouvrir = bouton("Coder ici, dans la page"), corps = el("div");
    corps.hidden = true; boite.append(ouvrir, corps);
    ouvrir.onclick = function () {
      ouvrir.disabled = true; ouvrir.textContent = "Ouverture de l'éditeur…";
      script(racine + "vendor/editeur.js").then(monter, function () { ouvrir.disabled = false; ouvrir.textContent = "Éditeur indisponible : réessayer"; delete charges[racine + "vendor/editeur.js"]; });
    };
    function monter() {
      ouvrir.hidden = true; corps.hidden = false;
      var langues = Object.keys(info.departs), lang = langues[0], editeur;
      var choix = el("select"), zone = el("div", "atelier-editeur"), barre = el("div", "atelier-barre");
      var verif = bouton("Vérifier", "atelier-principal"), pas = bouton("Pas à pas"), remise = bouton("Recommencer"), tele = bouton("Télécharger");
      var retour = el("div", "atelier-retour"), trace = el("div", "atelier-trace");
      var voir = bouton("Voir l'aperçu"), apercu = el("div", "atelier-apercu"), ecran = null;
      apercu.hidden = true;
      function fermerApercu() { if (ecran) { ecran.fermer(); ecran = null; } apercu.replaceChildren(); apercu.hidden = true; }
      async function montrerApercu() {
        fermerApercu();
        if (lang === "html") {
          await script(racine + "xtra/web-essai.js");
          apercu.append(el("small", "", "Aperçu (tu peux cliquer)")); apercu.hidden = false;
          return window.EssaiWeb.apercu(editeur.lire(), apercu);
        }
        try {
          var r = await compiler(editeur.lire(), ex + ".tsx", suivi);
          if (r.erreurs.length) return montrerErreur({ligne: r.erreurs[0].ligne, court: r.erreurs[0].message});
          await script(racine + "vendor/react.js");
          var zone = el("div"); apercu.append(el("small", "", "Aperçu (tu peux cliquer)"), zone); apercu.hidden = false;
          ecran = await window.Apercu.monter(r.js, zone); retour.replaceChildren();
        } catch (e) { panne(e); }
      }
      voir.onclick = function () { occuper(true); retour.replaceChildren(); montrerApercu().then(function () { occuper(false); }); };
      retour.setAttribute("role", "status");
      var cle = function () { return "cdz-code:" + dossier + "/" + ex + "." + lang; };
      langues.forEach(function (l) { var o = el("option", "", NOMS[l]); o.value = l; choix.append(o); });
      choix.hidden = langues.length < 2; choix.setAttribute("aria-label", "Langage");
      function installer() {
        zone.replaceChildren(); retour.replaceChildren(); trace.replaceChildren();
        editeur = window.Editeur.creer(zone, relire(cle()) || info.departs[lang], lang, function (t) { garder(cle(), t); });
        pas.hidden = lang !== "py"; voir.hidden = lang !== "tsx" && lang !== "html"; fermerApercu();
      }
      choix.onchange = function () { lang = choix.value; installer(); };
      remise.onclick = function () { if (confirm("Revenir au programme de départ ? Ton code sera effacé.")) { garder(cle(), null); installer(); } };
      tele.onclick = function () {
        var a = el("a"); a.href = URL.createObjectURL(new Blob([editeur.lire()], {type: "text/plain"})); a.download = ex + "." + lang; a.click();
      };
      function occuper(v) { verif.disabled = pas.disabled = voir.disabled = v; }
      function suivi(t) { retour.replaceChildren(el("p", "", t)); }
      function panne(e) { retour.replaceChildren(el("p", "atelier-faux", e.message)); }
      function montrerErreur(r) {
        retour.replaceChildren(el("p", "atelier-faux", "À revoir"), el("pre", "", r.court));
        if (r.situation) retour.append(bloc("Situation testée", r.situation));
        if (r.saisie) retour.append(bloc("Saisie donnée au programme", r.saisie));
        if (r.attendu !== undefined) retour.append(bloc("Attendu", r.attendu), bloc("Obtenu", r.obtenu));
        if (r.long) { var d = el("details"); d.append(el("summary", "", "M'expliquer l'erreur"), el("p", "atelier-explication", r.long)); retour.append(d); }
        if (r.ligne) editeur.surligner(r.ligne);
      }
      function avertir(r) {
        if (!r.avertissements || !r.avertissements.length) return;
        var d = el("div", "atelier-relecture"), ul = el("ul");
        d.append(el("p", "", "Avertissements du compilateur, à corriger :"), ul);
        r.avertissements.forEach(function (a) { ul.append(el("li", "", "Ligne " + a.ligne + " : " + a.texte)); });
        retour.append(d);
      }
      function conseiller(source) {
        var liste = window.Relecture(source, lang);
        if (!liste.length) return;
        var d = el("div", "atelier-relecture"), ul = el("ul");
        d.append(el("p", "", "Relecture : " + liste.length + (liste.length > 1 ? " points" : " point") + " à soigner (charte du développeur)"), ul);
        liste.forEach(function (c) { ul.append(el("li", "", "Ligne " + c.ligne + " : " + c.texte)); });
        retour.append(d);
      }
      verif.onclick = function () {
        occuper(true); trace.replaceChildren(); editeur.surligner(null); suivi(lang === "js" || lang === "html" ? "Exécution…" : lang === "java" ? "Chargement de Java…" : lang === "c" ? "Compilation (le premier chargement télécharge environ 50 Mo)…" : lang === "py" || lang === "sql" ? "Chargement de Python (plus long la première fois)…" : "Vérification des types (plus long la première fois)…");
        var source = editeur.lire();
        (lang === "java" ? verifierJava(source, info.cas, suivi) : lang === "html" ? verifierWeb(source, info.cas, corps) : lang === "ts" || lang === "tsx" ? verifierTs(source, ex + "." + lang, info.cas, suivi, corps) : demander(lang, {action: "verifier", source: source, nom: ex + "." + lang, cas: info.cas}, suivi)).then(function (r) {
          if (!r.ok) { montrerErreur(r); avertir(r); return conseiller(source); }
          retour.replaceChildren(el("p", "atelier-juste", "Réussi : tous les tests passent (" + info.cas.length + ")."));
          avertir(r);
          conseiller(source);
          window.Jeu.valider(dossier, Number(ex.slice(2)), total);
        }, panne).then(function () { occuper(false); });
      };
      pas.onclick = function () {
        retour.replaceChildren(); trace.replaceChildren();
        var saisie = el("textarea"), go = bouton("Dérouler", "atelier-principal"), vue = el("div");
        saisie.value = info.cas[0].entree; saisie.rows = Math.min(6, saisie.value.split("\n").length + 1);
        var l = el("label", "", "Saisie du programme (une ligne par input)"); l.append(saisie);
        trace.append(l, go, vue);
        go.onclick = function () {
          occuper(true); go.disabled = true; suivi("Chargement de Python…");
          demander("py", {action: "pas", source: editeur.lire(), nom: ex + ".py", entree: saisie.value}, suivi).then(function (r) {
            retour.replaceChildren(); derouler(vue, r);
          }, panne).then(function () { occuper(false); go.disabled = false; });
        };
      };
      function derouler(vue, r) {
        var i = 0, avant = bouton("Précédent"), apres = bouton("Suivant", "atelier-principal"), rang = el("p"), etat = el("div");
        var nav = el("div", "atelier-barre"); nav.append(avant, apres); vue.replaceChildren(nav, rang, etat);
        function montrer() {
          var p = r.pas[i];
          avant.disabled = i === 0; apres.disabled = i >= r.pas.length - 1;
          if (!p) { rang.textContent = r.erreur ? r.erreur.court : "Rien à dérouler."; if (r.erreur) editeur.surligner(r.erreur.ligne); return; }
          editeur.surligner(p.ligne);
          rang.textContent = "Étape " + (i + 1) + " sur " + r.pas.length + (p.ligne ? " : la ligne " + p.ligne + " va s'exécuter." : " : programme terminé.");
          etat.replaceChildren();
          p.piles.forEach(function (f) {
            var t = el("table"), c = el("caption", "", f.nom === "programme" ? "Variables" : "Dans la fonction " + f.nom); t.append(c);
            Object.keys(f.variables).forEach(function (k) { var tr = el("tr"); tr.append(el("th", "", k), el("td", "", f.variables[k])); t.append(tr); });
            if (!Object.keys(f.variables).length) { var tr = el("tr"); tr.append(el("td", "", "aucune pour l'instant")); t.append(tr); }
            etat.append(t);
          });
          etat.append(bloc("Affiché jusqu'ici", p.sortie));
          if (i === r.pas.length - 1 && r.erreur) etat.append(el("p", "atelier-faux", r.erreur.court));
          if (i === r.pas.length - 1 && r.coupe) etat.append(el("p", "", "Arrêt après " + r.pas.length + " étapes."));
        }
        avant.onclick = function () { i--; montrer(); }; apres.onclick = function () { i++; montrer(); };
        montrer();
      }
      barre.append(verif, voir, pas, remise, tele); corps.append(choix, zone, barre, retour, apercu, trace);
      installer();
    }
    return boite;
  }

  function demarrer() {
    var m = location.pathname.match(/\/semaines\/s(\d\d)(\/|\.html)/), dossier;
    if (m) dossier = "s" + m[1];
    else if ((m = location.pathname.match(/\/modules\/(\w+)(\/|\.html)/))) dossier = m[1];
    else if (/\/passerelle(\/|\.html)/.test(location.pathname)) dossier = "passerelle";
    else return;
    fetch(racine + "exos/" + dossier + ".json").then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d) return;
      var titres = Array.from(document.querySelectorAll(".md-content__inner h3")).filter(function (h) { return /^Exercice/.test(h.textContent); });
      titres.forEach(function (h, i) {
        var ex = "ex" + (i + 1), info = d.exercices[ex];
        if (!info) return;
        // Placé avant le corrigé, pour essayer d'abord
        var x = h.nextElementSibling;
        while (x && !/^H[23]$/.test(x.tagName) && x.tagName !== "DETAILS" && !x.classList.contains("jeu-statut")) x = x.nextElementSibling;
        var a = atelier(dossier, ex, info, d.total);
        if (x) x.before(a); else h.parentNode.append(a);
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer); else demarrer();
})();
