// XP, niveaux et badges. Tout reste dans le navigateur de l'apprenant.
(function () {
  "use strict";
  var racine = document.currentScript.src.replace(/xtra\/jeu\.js.*$/, "");
  var CLES = [["genie-biblio","bibliotheque","La bibliothèque"],["genie-portier","portier","Le portier"],["genie-annuaire","annuaire","Un nom parmi un million"],["genie-change","changement","Le client change d'avis"],["genie-comptoir","comptoir","Le comptoir"],["genie-monnaie","monnaie","Rendre la monnaie"],["genie-tri","tri","L'étagère en désordre"]];
  var BONUS = ["genie-objets","objets","La télécommande universelle"];
  var MONDES = [["Python","Les fondations",1,10],["JavaScript","Le web qui réagit",11,16],["Java et SQL","Les grandes applications",17,24],["Nouvelles logiques","Penser autrement",25,30],["Autonomie","Un langage inconnu",31,38]];
  var NIVEAUX = [[0,"Curieux"],[200,"Apprenti"],[600,"Bricoleur"],[1200,"Bâtisseur"],[2200,"Artisan du code"],[3500,"Développeur"],[5000,"Polyglotte"],[6500,"Autonome"]];
  function lire(c) { try { return localStorage.getItem(c); } catch (e) { return null; } }
  function ecrire(c, v) { try { localStorage.setItem(c, v); } catch (e) {} }
  var etat = {quiz: {}, ex: {}, sem: {}, jours: [], attaques: {}, tenace: false};
  try { Object.assign(etat, JSON.parse(lire("cdz")) || {}); } catch (e) {}
  function sauver() { ecrire("cdz", JSON.stringify(etat)); }
  function jour() { var d = new Date().toLocaleDateString("fr-CA"); if (etat.jours.indexOf(d) < 0) etat.jours.push(d); }
  var num = function (n) { return "s" + String(n).padStart(2, "0"); };
  var seuil = function (n) { return n <= 24 ? 14 : 12; };
  var validee = function (n) { return etat.sem[num(n)] >= seuil(n); };
  var faites = function (a, b) { var k = 0; for (var i = a; i <= b; i++) if (validee(i)) k++; return k; };
  // La semaine 19 bis (objets) demande la mission et la note
  var objetsFait = function () { return lire("genie-objets-reussi") === "oui" && etat.sem.objets >= 14; };
  var suiteObjets = function () { return lire("genie-objets-reussi") === "oui" ? "modules/objets/" : "genie/objets.html"; };
  var missions = function () { return CLES.filter(function (m) { return lire(m[0] + "-reussi") === "oui"; }).length; };
  var nbEx = function () { return Object.keys(etat.ex).length; };
  var bonusMission = function () { return lire("genie-objets-reussi") === "oui"; };
  var bonusValide = function () { return etat.sem.objets >= 14; };
  var xp = function () { return (bonusMission() ? 100 : 0) + (bonusValide() ? 50 : 0) + Object.keys(etat.quiz).length * 5 + missions() * 100 + nbEx() * 20 + faites(1, 38) * 50; };
  function niveau() {
    var x = xp(), i = 0;
    while (i + 1 < NIVEAUX.length && x >= NIVEAUX[i + 1][0]) i++;
    var bas = NIVEAUX[i][0], haut = NIVEAUX[i + 1] ? NIVEAUX[i + 1][0] : null;
    return {rang: i + 1, nom: NIVEAUX[i][1], xp: x, haut: haut, part: haut ? (x - bas) / (haut - bas) : 1};
  }
  function badges() {
    return [["Premier duel","Réussir une mission",missions() >= 1],["Dompteur de génie","Réussir les 7 missions",missions() >= 7],["Tenace","Réussir après 5 attaques",etat.tenace],["Architecte d'objets","Réussir la semaine 19 bis",objetsFait()],["Premier pas","Valider un exercice",nbEx() >= 1],["Lancé","10 exercices",nbEx() >= 10],["Infatigable","50 exercices",nbEx() >= 50],["Régulier","Travailler 3 jours différents",etat.jours.length >= 3]]
      .concat(MONDES.map(function (m) { return ["Monde " + m[0], "Valider les semaines " + m[2] + " à " + m[3], faites(m[2], m[3]) === m[3] - m[2] + 1 && (m[2] !== 17 || objetsFait())]; }));
  }
  function el(nom, classe, texte) { var e = document.createElement(nom); if (classe) e.className = classe; if (texte !== undefined) e.textContent = texte; return e; }
  function barre(part) { var b = el("div", "jeu-barre"), i = el("i"); i.style.width = Math.round(part * 100) + "%"; b.append(i); return b; }
  function toast(titre, texte) {
    var z = document.getElementById("jeu-toasts");
    if (!z) { z = el("div"); z.id = "jeu-toasts"; z.setAttribute("role", "status"); document.body.append(z); }
    var t = el("div", "jeu-toast"); t.append(el("strong", "", titre), el("span", "", texte)); z.append(t);
    setTimeout(function () { t.remove(); }, 4500);
  }
  function confettis() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (var i = 0; i < 60; i++) {
      var c = el("i", "jeu-confetti"); c.style.left = Math.random() * 100 + "vw";
      c.style.background = "hsl(" + Math.floor(Math.random() * 360) + " 85% 60%)";
      c.style.animationDelay = Math.random() * 0.4 + "s"; document.body.append(c);
      setTimeout(function (x) { x.remove(); }, 2600, c);
    }
  }
  // Applique une action, puis annonce les gains.
  function gagner(action) {
    var avant = niveau(), b0 = badges().map(function (b) { return b[2]; });
    action();
    jour(); sauver();
    var apres = niveau(), gain = apres.xp - avant.xp;
    if (gain > 0) toast("+" + gain + " XP", "Total : " + apres.xp + " XP");
    if (apres.rang > avant.rang) { toast("Niveau " + apres.rang, "Tu deviens : " + apres.nom); confettis(); }
    badges().forEach(function (b, i) { if (b[2] && !b0[i]) { toast("Nouveau badge : " + b[0], b[1]); confettis(); } });
    peindre();
  }
  function peindre() {
    var n = niveau();
    var puce = document.querySelector(".jeu-puce");
    if (puce) puce.textContent = "Niv. " + n.rang + " · " + n.xp + " XP";
    accueil();
  }
  function explications(titres, textes) {
    var d = el("div", "jeu-pourquoi");
    textes.forEach(function (t, i) { var c = el("div"); c.append(el("strong", "", titres[i]), el("p", "", t)); d.append(c); });
    return d;
  }
  // Page d'accueil
  function accueil() {
    var z = document.getElementById("tableau-de-bord");
    if (!z) return;
    z.replaceChildren();
    var n = niveau(), j = el("div", "jeu-joueur");
    j.append(el("div", "jeu-rang", String(n.rang)));
    var info = el("div"); info.append(el("strong", "", n.nom), el("span", "", n.xp + " XP" + (n.haut ? " · encore " + (n.haut - n.xp) + " pour le niveau suivant" : "")), barre(n.part));
    j.append(info); z.append(j);
    var fm = missions();
    var suite = null, label = "";
    var m = CLES.find(function (c) { return lire(c[0] + "-reussi") !== "oui"; });
    if (m) { suite = "genie/" + m[1] + ".html"; label = (fm ? "Continuer : " : "Jouer : ") + m[2]; }
    else {
      for (var s = 1; s <= 38; s++) {
        if (s === 20 && !objetsFait()) { suite = suiteObjets(); label = "Continuer : semaine 19 bis, les objets"; break; }
        if (!validee(s)) { suite = "semaines/" + num(s) + "/"; label = "Continuer : semaine " + s; break; }
      }
    }
    if (suite) { var a = el("a", "jeu-cta", label); a.href = racine + suite; z.append(a); }
    var expl = document.getElementById("explications");
    if (expl) z.append(expl.content.cloneNode(true));
    z.append(el("h2", "", "La carte"));
    var carte = el("div", "jeu-carte");
    function monde(titre, sous, fait, total, cible, rang) {
      var a = el("a", "jeu-monde" + (fait === total ? " fini" : "")); a.href = racine + cible;
      a.append(el("small", "", "Monde " + rang), el("strong", "", titre), el("span", "", sous), barre(fait / total), el("small", "", fait + " / " + total));
      carte.append(a);
    }
    monde("Le génie", "Penser avant de coder", fm, 7, "genie/" + (m || CLES[0])[1] + ".html", 1);
    MONDES.forEach(function (w, i) {
      var p = w[2]; while (p < w[3] && validee(p)) p++;
      var java = w[2] === 17, cible = java && p > 19 && !objetsFait() ? suiteObjets() : "semaines/" + num(p) + "/";
      monde(w[0], w[1], faites(w[2], w[3]) + (java && objetsFait() ? 1 : 0), w[3] - w[2] + 1 + (java ? 1 : 0), cible, i + 2);
    });
    z.append(carte);
    z.append(el("h2", "", "Tes badges"));
    var g = el("div", "jeu-badges");
    badges().forEach(function (b) {
      var d = el("div", "jeu-badge" + (b[2] ? " obtenu" : ""));
      d.append(el("i"), el("strong", "", b[0]), el("span", "", b[2] ? "Obtenu" : b[1]));
      g.append(d);
    });
    z.append(g);
  }
  // Leçon en petites étapes : une question ouvre la suivante
  function etapes(art) {
    var liste = Array.from(art.querySelectorAll(".jeu-etape"));
    if (!liste.length) return;
    var tout = el("button", "jeu-bouton", "Afficher toute la leçon"); tout.type = "button";
    function maj() {
      var ouvert = true;
      liste.forEach(function (e) {
        var q = e.querySelector(".jeu-quiz");
        e.hidden = !ouvert;
        if (q && !etat.quiz[q.dataset.id]) ouvert = false;
      });
      tout.hidden = !liste.some(function (e) { return e.hidden; });
    }
    liste.forEach(function (e, i) {
      e.prepend(el("small", "jeu-num", "Étape " + (i + 1) + " sur " + liste.length));
      var q = e.querySelector(".jeu-quiz"), retour = q.querySelector(".jeu-retour");
      q.querySelectorAll("button[data-choix]").forEach(function (b) {
        if (etat.quiz[q.dataset.id] && b.dataset.choix === q.dataset.bonne) b.classList.add("juste");
        b.onclick = function () {
          var bon = b.dataset.choix === q.dataset.bonne;
          q.querySelectorAll("button[data-choix]").forEach(function (x) { x.classList.remove("juste", "faux"); });
          b.classList.add(bon ? "juste" : "faux");
          retour.textContent = bon ? q.dataset.oui : q.dataset.non + " Essaie encore.";
          if (bon && !etat.quiz[q.dataset.id]) gagner(function () { etat.quiz[q.dataset.id] = 1; });
          maj();
        };
      });
    });
    tout.onclick = function () { liste.forEach(function (e) { e.hidden = false; }); tout.hidden = true; };
    liste[liste.length - 1].after(tout);
    maj();
  }
  // Page d'une semaine : explications, onglets, boutons de réussite
  function semaine(n, module) {
    var art = document.querySelector(".md-content__inner"), h1 = art && art.querySelector("h1");
    if (!h1) return;
    var cle = module || num(n), t = module ? window.OBJETS : window.SEMAINES[n - 1];
    h1.after(explications(["Pourquoi ?", "En clair", "Comment faire"], t));
    Array.from(art.querySelectorAll("h3")).filter(function (h) { return /^Exercice/.test(h.textContent); }).forEach(function (h, i) {
      var id = cle + "/ex" + (i + 1), fin = h;
      while (fin.nextElementSibling && !/^H[23]$/.test(fin.nextElementSibling.tagName)) fin = fin.nextElementSibling;
      var b = el("button", "jeu-bouton"); b.type = "button";
      function maj() { b.classList.toggle("fait", !!etat.ex[id]); b.textContent = etat.ex[id] ? "Exercice réussi" : "J'ai réussi cet exercice (+20 XP)"; }
      b.onclick = function () { gagner(function () { if (etat.ex[id]) delete etat.ex[id]; else etat.ex[id] = 1; }); maj(); };
      maj(); fin.after(b);
    });
    etapes(art);
    var groupes = {}, ordre = [], courant = null;
    Array.from(art.children).forEach(function (e) {
      if (e.tagName === "H2") {
        var x = e.textContent;
        var nom = /^[12]\./.test(x) ? "Comprendre" : /^3\./.test(x) ? "S'entraîner" : /^4\./.test(x) ? "Créer" : /^5\./.test(x) ? "Valider" : null;
        if (nom) courant = nom;
      }
      if (courant) { if (!groupes[courant]) { groupes[courant] = []; ordre.push(courant); } groupes[courant].push(e); }
    });
    function valider(parent) {
      var d = el("div", "jeu-valider"), l = el("label", "", "Ma note sur 20 "), c = el("input"), b = el("button", "jeu-bouton", "Valider la semaine (+50 XP)"), r = el("p");
      c.type = "number"; c.min = 0; c.max = 20; c.value = etat.sem[cle] === undefined ? "" : etat.sem[cle]; l.append(c); b.type = "button";
      r.textContent = etat.sem[cle] >= seuil(n) ? "Semaine validée." : "Il faut au moins " + seuil(n) + " sur 20.";
      b.onclick = function () {
        var v = Number(c.value);
        if (c.value === "" || v < 0 || v > 20) { r.textContent = "Entre une note de 0 à 20."; return; }
        gagner(function () { etat.sem[cle] = v; });
        r.textContent = v >= seuil(n) ? "Semaine validée." : "Pas encore : revois ce qui bloque, puis reviens.";
      };
      d.append(l, b, r); parent.append(d);
    }
    if (ordre.length < 2) { valider(art); return; }
    var onglets = el("div", "jeu-onglets"), panneaux = {};
    groupes[ordre[0]][0].before(onglets);
    function montrer(nom) {
      ordre.forEach(function (o) { panneaux[o].hidden = o !== nom; });
      Array.from(onglets.children).forEach(function (b) { b.setAttribute("aria-pressed", String(b.textContent === nom)); });
    }
    var apres = onglets;
    ordre.forEach(function (nom, i) {
      var b = el("button", "", nom); b.type = "button"; b.onclick = function () { montrer(nom); }; onglets.append(b);
      var p = el("section"); panneaux[nom] = p; apres.after(p); apres = p;
      groupes[nom].forEach(function (e) { p.append(e); });
      if (nom === "Valider") valider(p);
      if (ordre[i + 1]) { var s = el("button", "jeu-bouton suite", "Étape suivante : " + ordre[i + 1]); s.type = "button"; s.onclick = function () { montrer(ordre[i + 1]); onglets.scrollIntoView(); }; p.append(s); }
    });
    function ancre() {
      var c = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      var nom = c && ordre.find(function (o) { return panneaux[o].contains(c); });
      if (nom) { montrer(nom); c.scrollIntoView(); }
    }
    montrer(ordre[0]); ancre(); addEventListener("hashchange", ancre);
  }
  // Page d'une mission
  var courante = null;
  function mission(cle, reussi) {
    if (!reussi) { etat.attaques[cle] = (etat.attaques[cle] || 0) + 1; jour(); sauver(); return; }
    var deja = etat.attaques[cle + "-vu"];
    var r = document.getElementById("resultat");
    if (r && window.MISSIONS[cle]) { var d = el("div", "jeu-appris"); d.append(el("strong", "", "Ce que tu viens d'apprendre"), el("p", "", window.MISSIONS[cle][2])); r.append(d); }
    var i = CLES.findIndex(function (c) { return c[0] === cle; });
    if (r && i < 0) { var suite = el("a", "jeu-cta", "Continuer : la leçon sur les objets"); suite.href = racine + "modules/objets/"; r.append(suite); }
    if (r && i >= 0 && CLES[i + 1]) { var a = el("a", "jeu-cta", "Mission suivante : " + CLES[i + 1][2]); a.href = CLES[i + 1][1] + ".html"; r.append(a); }
    if (deja) return;
    var avant = lire(cle + "-reussi");
    ecrire(cle + "-reussi", "non");
    gagner(function () { ecrire(cle + "-reussi", "oui"); etat.attaques[cle + "-vu"] = 1; if ((etat.attaques[cle] || 0) >= 5) etat.tenace = true; });
    if (avant !== "oui") confettis();
  }
  window.Jeu = {mission: mission};
  function demarrer() {
    var entete = document.querySelector(".md-header__inner");
    if (entete) { var p = el("a", "jeu-puce"); p.href = racine; entete.insertBefore(p, entete.querySelector(".md-header__title").nextSibling); }
    var page = location.pathname.match(/genie\/(\w+)\.html$/);
    if (page) {
      courante = CLES.concat([BONUS]).find(function (c) { return c[1] === page[1]; });
      var h1 = document.querySelector("h1");
      if (courante && h1) {
        var t = window.MISSIONS[courante[0]];
        h1.after(explications(["Pourquoi ?", "Comment jouer"], t.slice(0, 2)));
        var haut = el("div", "jeu-haut"), r = el("a", "", "Carte du parcours"), pu = el("span", "jeu-puce"); r.href = racine; haut.append(r, pu); document.body.prepend(haut);
      }
    }
    var s = location.pathname.match(/semaines\/s(\d\d)(\/|\.html)/);
    if (s) semaine(Number(s[1]));
    if (/modules\/objets(\/|\.html)/.test(location.pathname)) semaine(19, "objets");
    peindre();
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", demarrer); else demarrer();
  addEventListener("pageshow", function (e) { if (e.persisted) location.reload(); });
})();
