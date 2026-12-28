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
  var etat = {quiz: {}, rev: {}, ex: {}, sem: {}, jours: [], attaques: {}, tenace: false, chaine: [], nom: ""};
  // Révisions espacées : une question réussie revient après 1, 3, 7, 21 puis 60 jours
  var DELAIS = [1, 3, 7, 21, 60];
  function programmer(id, rang) { etat.rev[id] = {n: rang, d: Date.now() + DELAIS[rang] * 86400000}; }
  function aRevoir() { return Object.keys(etat.quiz).filter(function (id) { return !etat.rev[id] || etat.rev[id].d <= Date.now(); }); }
  try { Object.assign(etat, JSON.parse(lire("cdz")) || {}); } catch (e) {}
  function sauver() { ecrire("cdz", JSON.stringify(etat)); }
  function jour() { var d = new Date().toLocaleDateString("fr-CA"); if (etat.jours.indexOf(d) < 0) etat.jours.push(d); }
  var num = function (n) { return "s" + String(n).padStart(2, "0"); };
  var seuil = function (n) { return n <= 24 ? 14 : 12; };
  var validee = function (n) { return etat.sem[num(n)] >= seuil(n); };
  var faites = function (a, b) { var k = 0; for (var i = a; i <= b; i++) if (validee(i)) k++; return k; };
  // La semaine 19 bis (objets) demande la mission et la note
  var objetsFait = function () { return lire("genie-objets-reussi") === "oui" && etat.sem.objets >= 14; };
  var suiteObjets = function () { return "modules/objets/"; };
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
  // Un logo par badge, dans le même ordre que badges() : [couleur, tracé]
  var LOGOS = [
    ["#e11d48","M13 3 6 13.5h5L10 21l8-11h-5z"],                                   // éclair
    ["#d97706","M4 8l4.5 4L12 5.5l3.5 6.5L20 8l-2 10H6z"],                         // couronne
    ["#0f766e","M3 19 9.5 7l3.5 6 2.5-3.5L21 19z"],                                // sommet
    ["#7c3aed","M12 3l8 4.5v9L12 21l-8-4.5v-9zM6.5 8.7 12 11.8l5.5-3.1L12 5.6zM11 13.5 6 10.7v4.7l5 2.8zm2 0v4.7l5-2.8v-4.7z"], // cube
    ["#16a34a","M9.5 18 3.5 12l2.5-2.5 3.5 3.5L18 4.5 20.500 7z"],                    // coche
    ["#2563eb","M12 2c4 3 5 7 4 12l3 4v3l-5-3h-4l-5 3v-3l3-4C7 9 8 5 12 2zm0 6a2 2 0 100 4 2 2 0 000-4z"], // fusée
    ["#db2777","M7 7.500c2.500 0 3.700 1.700 5 3 1.300-1.300 2.500-3 5-3a4.500 4.500 0 110 9c-2.500 0-3.700-1.700-5-3-1.300 1.300-2.500 3-5 3a4.500 4.500 0 110-9zm0 2.500a2 2 0 100 4c1 0 1.800-.8 2.800-2-1-1.200-1.800-2-2.800-2zm10 0c-1 0-1.800.8-2.800 2 1 1.200 1.800 2 2.8 2a2 2 0 100-4z"], // infini
    ["#0891b2","M7 3h2v2h6V3h2v2h3v16H4V5h3zm-1 7v9h12v-9zm2 2h3v3H8z"],           // calendrier
    ["#1d4ed8","M3 15h8v5H3zm10 0h8v5h-8zM8 8h8v5H8z"],                            // briques : les fondations
    ["#ca8a04","M12 3a9 9 0 110 18 9 9 0 010-18zm-6.800 8h3.300c.1-1.900.5-3.600 1.100-4.900A7 7 0 005.200 11zm0 2a7 7 0 004.400 4.900c-.6-1.300-1-3-1.100-4.900zm5.300 0c.2 3.500 1 5.500 1.5 5.800.5-.3 1.300-2.300 1.500-5.800zm0-2h3c-.2-3.500-1-5.500-1.500-5.800-.5.3-1.300 2.300-1.5 5.800zm5 2c-.1 1.900-.5 3.600-1.100 4.900a7 7 0 004.400-4.9zm3.3-2a7 7 0 00-4.400-4.900c.6 1.300 1 3 1.100 4.900z"], // globe
    ["#c2410c","M12 3c4.400 0 8 1.300 8 3s-3.600 3-8 3-8-1.300-8-3 3.600-3 8-3zM4 9c1.500 1.300 4.500 2 8 2s6.500-.7 8-2v3c0 1.700-3.600 3-8 3s-8-1.300-8-3zm0 6c1.500 1.300 4.500 2 8 2s6.500-.7 8-2v3c0 1.700-3.600 3-8 3s-8-1.300-8-3z"], // base de données
    ["#9333ea","M4 4h6v2a2 2 0 104 0V4h6v6h-2a2 2 0 100 4h2v6h-6v-2a2 2 0 10-4 0v2H4v-6h2a2 2 0 100-4H4z"], // puzzle
    ["#0369a1","M12 2a10 10 0 110 20 10 10 0 010-20zm0 2a8 8 0 100 16 8 8 0 000-16zm4.500 3.500-3 6-6 3 3-6zM12 11a1 1 0 100 2 1 1 0 000-2z"] // boussole
  ];
  function logo(i, obtenu) {
    var NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), c = document.createElementNS(NS, "circle"), p = document.createElementNS(NS, "path");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "jeu-logo"); s.setAttribute("aria-hidden", "true");
    c.setAttribute("cx", 12); c.setAttribute("cy", 12); c.setAttribute("r", 12); c.setAttribute("fill", obtenu ? LOGOS[i][0] : "#8a8a93");
    p.setAttribute("d", LOGOS[i][1]); p.setAttribute("fill", "#fff"); p.setAttribute("fill-rule", "evenodd"); p.setAttribute("transform", "translate(4.2 4.2) scale(.65)");
    s.append(c, p); return s;
  }
  function liste() {
    var g = el("div", "jeu-badges");
    badges().forEach(function (b, i) {
      var d = el("div", "jeu-badge" + (b[2] ? " obtenu" : ""));
      d.append(logo(i, b[2]), el("strong", "", b[0]), el("span", "", b[2] ? "Obtenu" : b[1]));
      g.append(d);
    });
    return g;
  }
  // La barre du haut : tous les logos (grisés tant que non gagnés), et un appui ouvre la liste complète
  function medailles() {
    var z = el("button", "jeu-medailles"); z.type = "button"; z.setAttribute("aria-expanded", "false");
    z.onclick = function () {
      var p = document.getElementById("jeu-panneau");
      if (p) return fermer();
      p = el("div"); p.id = "jeu-panneau"; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "Mes badges");
      var x = el("button", "jeu-bouton", "Fermer"); x.type = "button"; x.onclick = fermer;
      p.append(el("strong", "", "Mes badges"), liste(), x); document.body.append(p);
      z.setAttribute("aria-expanded", "true"); x.focus();
    };
    function fermer() { var p = document.getElementById("jeu-panneau"); if (p) p.remove(); z.setAttribute("aria-expanded", "false"); z.focus(); }
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.getElementById("jeu-panneau")) fermer(); });
    return z;
  }
  function el(nom, classe, texte) { var e = document.createElement(nom); if (classe) e.className = classe; if (texte !== undefined) e.textContent = texte; return e; }
  function barre(part) { var b = el("div", "jeu-barre"), i = el("i"); i.style.width = Math.round(part * 100) + "%"; b.append(i); return b; }
  function toast(titre, texte, image) {
    var z = document.getElementById("jeu-toasts");
    if (!z) { z = el("div"); z.id = "jeu-toasts"; z.setAttribute("role", "status"); document.body.append(z); }
    var t = el("div", "jeu-toast"); if (image) t.append(image); t.append(el("strong", "", titre), el("span", "", texte)); z.append(t);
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
    badges().forEach(function (b, i) { if (b[2] && !b0[i]) { toast("Nouveau badge : " + b[0], b[1], logo(i, true)); confettis(); } });
    peindre();
  }
  function peindre() {
    var n = niveau();
    var puce = document.querySelector(".jeu-puce");
    if (puce) puce.textContent = "Niv. " + n.rang + " · " + n.xp + " XP";
    var tous = badges(), gagnes = [];
    tous.forEach(function (b, i) { if (b[2]) gagnes.push(i); });
    document.querySelectorAll(".jeu-medailles").forEach(function (z) {
      var texte = "Mes badges : " + gagnes.length + " sur " + tous.length;
      z.title = texte; z.setAttribute("aria-label", texte);
      z.replaceChildren.apply(z, tous.map(function (b, i) { var l = logo(i, b[2]); if (b[2]) l.classList.add("obtenu"); return l; }).concat(el("span", "", gagnes.length + "/" + tous.length)));
    });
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
    else if (!etat.passerelle && !validee(1) && !Object.keys(etat.ex).some(function (x) { return x[0] === "s"; })) {
      suite = "passerelle/"; label = "Continuer : la passerelle vers le code";
    } else {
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
    var poo = el("a", "jeu-cta", "La POO : programmation orientée objet" + (objetsFait() ? " (terminée)" : " (semaine 19 bis)"));
    poo.href = racine + "modules/objets/"; z.append(poo);
    var du = aRevoir().length;
    if (du) { var rv = el("a", "jeu-cta", "Réviser : " + du + " question(s)"); rv.href = racine + "reviser/"; z.append(rv); }
    var algo = el("a", "jeu-cta", "Structures et algorithmes : chercher, trier, pile, file"); algo.href = racine + "modules/algo/"; z.append(algo);
    var gr = el("a", "jeu-cta", "Niveau avancé : arbres et graphes"); gr.href = racine + "modules/graphes/"; z.append(gr);
    var pro = el("a", "jeu-cta", "Pratiques d'équipe : Git, relecture, tickets"); pro.href = racine + "modules/pro1/"; z.append(pro);
    var web = el("a", "jeu-cta", "Développement web : pages, React, API"); web.href = racine + "modules/web/"; z.append(web);
    var att = el("a", "jeu-cta", "Mon attestation"); att.href = racine + "attestation/"; z.append(att);
    z.append(el("h2", "", "Tes badges"));
    z.append(liste());
  }
  // Leçon en petites étapes : une question ouvre la suivante
  function etapes(art) {
    var liste = Array.from(art.querySelectorAll(".jeu-etape"));
    if (!liste.length) return;
    var tout = el("button", "jeu-bouton", "Afficher toute la leçon"); tout.type = "button";
    // Une étape déjà visible ne se referme jamais (après « Afficher toute la leçon » par exemple)
    function maj(depart) {
      var ouvert = true;
      liste.forEach(function (e) {
        var q = e.querySelector(".jeu-quiz");
        if (depart) e.hidden = !ouvert;
        else if (ouvert) e.hidden = false;
        if (q && !etat.quiz[q.dataset.id]) ouvert = false;
      });
      tout.hidden = !liste.some(function (e) { return e.hidden; });
    }
    liste.forEach(function (e, i) {
      e.prepend(el("small", "jeu-num", "Étape " + (i + 1) + " sur " + liste.length));
      var q = e.querySelector(".jeu-quiz"), retour = q.querySelector(".jeu-retour");
      var choix = Array.from(q.querySelectorAll("button[data-choix]"));
      for (var k = choix.length - 1; k > 0; k--) { var h = Math.floor(Math.random() * (k + 1)), x = choix[k]; choix[k] = choix[h]; choix[h] = x; }
      choix.forEach(function (c) { q.insertBefore(c, retour); });
      q.querySelectorAll("button[data-choix]").forEach(function (b) {
        if (etat.quiz[q.dataset.id] && b.dataset.choix === q.dataset.bonne) b.classList.add("juste");
        b.onclick = function () {
          var bon = b.dataset.choix === q.dataset.bonne;
          q.querySelectorAll("button[data-choix]").forEach(function (x) { x.classList.remove("juste", "faux"); });
          b.classList.add(bon ? "juste" : "faux");
          retour.textContent = bon ? q.dataset.oui : q.dataset.non + " Essaie encore.";
          if (bon && !etat.quiz[q.dataset.id]) gagner(function () { etat.quiz[q.dataset.id] = 1; programmer(q.dataset.id, 0); });
          maj();
        };
      });
    });
    tout.onclick = function () { liste.forEach(function (e) { e.hidden = false; }); tout.hidden = true; };
    liste[liste.length - 1].after(tout);
    maj(true);
  }
  window.Jeu = {valider: function () {}};
  // Page d'une semaine : explications, onglets, boutons de réussite
  function semaine(n, module) {
    var art = document.querySelector(".md-content__inner"), h1 = art && art.querySelector("h1");
    if (!h1) return;
    var cle = module || num(n), t = module ? (module === "objets" ? window.OBJETS : window.PRO[module]) : window.SEMAINES[n - 1];
    h1.after(explications(["Pourquoi ?", "En clair", "Comment faire"], t));
    Array.from(art.querySelectorAll("h3")).filter(function (h) { return /^Exercice/.test(h.textContent); }).forEach(function (h, i) {
      var id = cle + "/ex" + (i + 1), fin = h;
      while (fin.nextElementSibling && !/^H[23]$/.test(fin.nextElementSibling.tagName)) fin = fin.nextElementSibling;
      var b = el("p", "jeu-statut");
      b.dataset.ex = id; fin.after(b);
    });
    etapes(art);
    var premier = art.querySelector(".jeu-statut");
    if (premier) {
      var zone = el("div", "jeu-valider"), champ = el("input"), ok = el("button", "jeu-bouton", "Valider mon code"), msg = el("p");
      var dossier = module || cle;
      champ.type = "text"; champ.placeholder = "CDZ-..."; champ.setAttribute("aria-label", "Code du correcteur"); ok.type = "button";
      msg.textContent = n === 38 ? "Vérifie ton sujet avec la commande indiquée, puis colle ici le code affiché." : n >= 31 ? "Lance python verifier.py " + dossier + ", puis colle ici le code affiché." : "Inutile si tu codes dans la page : la validation est automatique. Sur ordinateur, lance python verifier.py " + dossier + " puis colle ici le code affiché.";
      var statuts = function () {
        art.querySelectorAll(".jeu-statut").forEach(function (s) {
          var fait = !!etat.ex[s.dataset.ex]; s.classList.toggle("fait", fait);
          s.textContent = fait ? "Exercice validé par le correcteur" : "Pas encore validé (+20 XP)";
        });
      };
      window.Jeu.valider = function (d, numero, total) {
        var id = d + "/ex" + numero;
        if (etat.ex[id]) return;
        gagner(function () { etat.ex[id] = 1; window.Sceau.ajouter(etat.chaine, "code", d, window.Sceau.creerCode(d, Math.pow(2, numero - 1), total)); });
        statuts();
      };
      ok.onclick = function () {
        var c = window.Sceau.lireCode(champ.value);
        if (!c) { msg.textContent = "Code illisible : copie-le en entier, à partir de CDZ-."; return; }
        if (n === 38 && c.dossier.indexOf("final_") === 0) dossier = "s38";
        else if (c.dossier !== dossier) { msg.textContent = "Ce code est celui de " + c.dossier + ", pas de cette page."; return; }
        var nouveaux = [];
        for (var i = 0; i < c.total; i++) if ((c.masque >> i & 1) && !etat.ex[dossier + "/ex" + (i + 1)]) nouveaux.push(dossier + "/ex" + (i + 1));
        if (!nouveaux.length) { msg.textContent = "Ces exercices sont déjà enregistrés."; return; }
        gagner(function () { nouveaux.forEach(function (n) { etat.ex[n] = 1; }); window.Sceau.ajouter(etat.chaine, "code", dossier, champ.value.replace(/\s+/g, "").toUpperCase()); });
        champ.value = ""; msg.textContent = nouveaux.length + " exercice(s) enregistré(s).";
        statuts();
      };
      var tous = art.querySelectorAll(".jeu-statut");
      zone.append(el("strong", "", "Tu as codé sur ton ordinateur ?"), msg, champ, ok); tous[tous.length - 1].after(zone); statuts();
    }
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
        gagner(function () { etat.sem[cle] = v; window.Sceau.ajouter(etat.chaine, "note", cle, v); });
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
    // Revient au début de l'étape affichée, juste sous les onglets (collés, eux ne servent pas de repère)
    function debut(nom, toujours) {
      var y = panneaux[nom].getBoundingClientRect().top + scrollY - onglets.offsetHeight - (parseFloat(getComputedStyle(onglets).top) || 0);
      if (toujours || scrollY > y) scrollTo({top: y, behavior: "instant"});
    }
    var apres = onglets;
    ordre.forEach(function (nom, i) {
      var b = el("button", "", nom); b.type = "button"; b.onclick = function () { montrer(nom); debut(nom); }; onglets.append(b);
      var p = el("section"); panneaux[nom] = p; apres.after(p); apres = p;
      groupes[nom].forEach(function (e) { p.append(e); });
      if (nom === "Valider") valider(p);
      if (ordre[i + 1]) { var s = el("button", "jeu-bouton suite", "Étape suivante : " + ordre[i + 1]); s.type = "button"; s.onclick = function () { montrer(ordre[i + 1]); debut(ordre[i + 1], true); }; p.append(s); }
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
    // La solution est gardée : la page de vérification la rejoue
    if (!etat.chaine.some(function (m) { return m.t === "mission" && m.id === cle; })) {
      var regles = null;
      try { regles = JSON.parse(lire(cle)); } catch (e) {}
      if (regles) { window.Sceau.ajouter(etat.chaine, "mission", cle, regles); sauver(); }
    }
    var r = document.getElementById("resultat");
    if (r && window.MISSIONS[cle]) { var d = el("div", "jeu-appris"); d.append(el("strong", "", "Ce que tu viens d'apprendre"), el("p", "", window.MISSIONS[cle][2])); r.append(d); }
    var i = CLES.findIndex(function (c) { return c[0] === cle; });
    if (r && i < 0) { var suite = el("a", "jeu-cta", "Retour à la leçon sur les objets, pour la valider"); suite.href = racine + "modules/objets/"; r.append(suite); }
    if (r && i === CLES.length - 1) { var pa = el("a", "jeu-cta", "Continuer : la passerelle vers le code"); pa.href = racine + "passerelle/"; r.append(pa); }
    if (r && i >= 0 && CLES[i + 1]) { var a = el("a", "jeu-cta", "Mission suivante : " + CLES[i + 1][2]); a.href = CLES[i + 1][1] + ".html"; r.append(a); }
    if (deja) return;
    var avant = lire(cle + "-reussi");
    ecrire(cle + "-reussi", "non");
    gagner(function () { ecrire(cle + "-reussi", "oui"); etat.attaques[cle + "-vu"] = 1; if ((etat.attaques[cle] || 0) >= 5) etat.tenace = true; });
    if (avant !== "oui") confettis();
  }
  function passerelle() {
    var art = document.querySelector(".md-content__inner");
    var b = el("button", "jeu-bouton"), a = el("a", "jeu-cta", "Continuer : semaine 1"); b.type = "button"; a.href = racine + "semaines/s01/";
    function maj() { b.textContent = etat.passerelle ? "Passerelle terminée" : "J'ai terminé la passerelle"; b.classList.toggle("fait", !!etat.passerelle); a.hidden = !etat.passerelle; }
    b.onclick = function () { etat.passerelle = true; jour(); sauver(); maj(); };
    maj(); art.append(b, a);
  }
  // Page de révision : les questions reviennent, tirées des leçons
  function reviser() {
    var z = document.getElementById("revisions");
    if (!z) return;
    var file = aRevoir().sort(function () { return Math.random() - .5; }).slice(0, 10), pages = {};
    function charger(id) {
      var s = id.match(/^s(\d\d)/), p = id.match(/^(pro\d|algo|graphes|projet|react|ts|web|api)(?=q)/), url = racine + (s ? "semaines/s" + s[1] + "/" : "modules/" + (p ? p[0] : "objets") + "/");
      pages[url] = pages[url] || fetch(url).then(function (r) { return r.text(); }).then(function (t) { return new DOMParser().parseFromString(t, "text/html"); });
      return pages[url].then(function (d) { return d.querySelector('.jeu-quiz[data-id="' + id + '"]'); });
    }
    function suivante() {
      var id = file.shift();
      if (!id) { z.replaceChildren(el("p", "", "Rien d'autre à revoir aujourd'hui. Reviens dans quelques jours.")); return; }
      charger(id).then(function (modele) {
        if (!modele) return suivante();
        var q = document.importNode(modele, true), retour = q.querySelector(".jeu-retour"), faute = false;
        var suite = el("button", "jeu-bouton", "Question suivante"); suite.type = "button"; suite.hidden = true; suite.onclick = suivante;
        var choix = Array.from(q.querySelectorAll("button[data-choix]")).sort(function () { return Math.random() - .5; });
        choix.forEach(function (b) {
          b.classList.remove("juste", "faux"); q.insertBefore(b, retour);
          b.onclick = function () {
            var bon = b.dataset.choix === q.dataset.bonne;
            b.classList.add(bon ? "juste" : "faux");
            retour.textContent = bon ? q.dataset.oui : q.dataset.non + " Essaie encore.";
            if (!bon) { faute = true; return; }
            // Une erreur ramène la question au début de la série
            programmer(id, faute || !etat.rev[id] ? 0 : Math.min(etat.rev[id].n + 1, DELAIS.length - 1)); jour(); sauver();
            suite.hidden = false; choix.forEach(function (c) { c.disabled = true; });
          };
        });
        retour.textContent = "";
        z.replaceChildren(q, suite);
      }, function () { z.replaceChildren(el("p", "", "Impossible de charger la question : vérifie ta connexion.")); });
    }
    suivante();
  }
  // Épreuve finale : tirer un sujet dans un langage pas encore connu
  function tirage() {
    var z = document.getElementById("tirage"), sujets = Array.from(document.querySelectorAll(".jeu-sujet"));
    if (!z) return;
    var cases = sujets.map(function (s) {
      var l = el("label"), c = el("input"); c.type = "checkbox"; l.append(c, document.createTextNode(" Je connais déjà " + s.dataset.langage)); l.style.display = "block"; return {c: c, l: l, s: s};
    });
    var b = el("button", "jeu-bouton", "Tirer mon sujet"), msg = el("p"); b.type = "button";
    function montrer() {
      sujets.forEach(function (s) { s.hidden = s.dataset.sujet !== etat.sujet; });
      cases.forEach(function (x) { x.l.hidden = !!etat.sujet; });
      b.hidden = !!etat.sujet;
      var s = sujets.find(function (x) { return x.dataset.sujet === etat.sujet; });
      msg.textContent = s ? "Ton sujet : " + s.dataset.langage + ", tiré le " + jourFr(etat.tire) + "." : "";
    }
    b.onclick = function () {
      var choix = cases.filter(function (x) { return !x.c.checked; });
      if (!choix.length) { msg.textContent = "Tu connais les quatre : décoche celui que tu maîtrises le moins."; return; }
      etat.sujet = choix[Math.floor(Math.random() * choix.length)].s.dataset.sujet; etat.tire = new Date().toISOString(); sauver(); montrer();
    };
    z.replaceChildren(); cases.forEach(function (x) { z.append(x.l); }); z.append(b, msg); montrer();
  }
  // Attestation, carnet et vérification
  var NOMS_MONDES = [["Le génie", null]].concat(MONDES.map(function (m) { return [m[0], m]; }));
  function lignes(b) {
    var toutes = CLES.concat([BONUS]);
    var res = [["Le génie (missions)", toutes.filter(function (m) { return b.missions[m[0]]; }).length, toutes.length, null]];
    MONDES.forEach(function (w) {
      var ids = [];
      for (var i = w[2]; i <= w[3]; i++) { ids.push(num(i)); if (i === 19) ids.push("objets"); }
      var ok = 0, exos = 0;
      ids.forEach(function (id) {
        var k = Object.keys(b.ex).filter(function (x) { return x.split("/")[0] === id; }).length;
        exos += k;
        var s = id === "objets" ? 19 : Number(id.slice(1));
        var complets = s === 33 || s === 37 || (b.total[id] && k === b.total[id]);
        if (complets && b.notes[id] >= seuil(s)) ok++;
      });
      res.push([w[0], ok, ids.length, exos]);
    });
    var pro = ["pro1", "pro2", "pro3"], exPro = 0;
    var faitsPro = pro.filter(function (id) {
      var k = Object.keys(b.ex).filter(function (x) { return x.split("/")[0] === id; }).length;
      exPro += k;
      return b.total[id] && k === b.total[id] && b.notes[id] >= 14;
    }).length;
    res.push(["Pratiques d'équipe", faitsPro, pro.length, exPro]);
    var web = ["web", "ts", "react", "api", "projet"], exWeb = 0;
    var faitsWeb = web.filter(function (id) {
      var k = Object.keys(b.ex).filter(function (x) { return x.split("/")[0] === id; }).length;
      exWeb += k;
      return b.total[id] && k === b.total[id] && b.notes[id] >= 14;
    }).length;
    res.push(["Développement web", faitsWeb, web.length, exWeb]);
    var exAlgo = Object.keys(b.ex).filter(function (x) { return x.split("/")[0] === "algo"; }).length;
    res.push(["Algorithmes de base", b.total.algo && exAlgo === b.total.algo && b.notes.algo >= 14 ? 1 : 0, 1, exAlgo]);
    var exG = Object.keys(b.ex).filter(function (x) { return x.split("/")[0] === "graphes"; }).length;
    var avance = ["Niveau avancé (facultatif)", b.total.graphes && exG === b.total.graphes && b.notes.graphes >= 14 ? 1 : 0, 1, exG];
    avance.facultatif = true;
    res.push(avance);
    return res;
  }
  var jourFr = function (d) { return d ? new Date(d).toLocaleDateString("fr-FR") : "-"; };
  function tableau(b) {
    var t = el("table"), corps = el("tbody");
    var tete = el("tr"); ["Monde", "Validé", "Exercices contrôlés"].forEach(function (x) { tete.append(el("th", "", x)); }); corps.append(tete);
    lignes(b).forEach(function (l) {
      var tr = el("tr"); [l[0], l[1] + " / " + l[2], l[3] === null ? "-" : String(l[3])].forEach(function (x) { tr.append(el("td", "", x)); }); corps.append(tr);
    });
    t.append(corps); return t;
  }
  function attestation() {
    var z = document.getElementById("attestation");
    if (!z) return;
    z.replaceChildren();
    var b = window.Sceau.bilan(etat.chaine), l = lignes(b), fini = l.every(function (x) { return x.facultatif || x[1] === x[2]; });
    var champ = el("input"); champ.type = "text"; champ.value = etat.nom; champ.placeholder = "Ton prénom et ton nom"; champ.setAttribute("aria-label", "Ton nom");
    champ.oninput = function () { etat.nom = champ.value; sauver(); };
    champ.onchange = attestation;
    var saisie = el("div", "jeu-valider jeu-sans-impression"); saisie.append(el("strong", "", "Ton nom sur l'attestation"), champ); z.append(saisie);
    var c = el("div", "jeu-certificat");
    c.append(el("h2", "", fini ? "Attestation de réussite du parcours" : "Attestation de progression"), el("p", "", "Coder en partant de zéro"), el("p", "jeu-nom", etat.nom || "(nom à renseigner)"),
      el("p", "", etat.chaine.length ? "Réussites enregistrées du " + jourFr(b.debut) + " au " + jourFr(b.fin) : "Aucune réussite enregistrée pour l'instant."), tableau(b),
      el("p", "", "Sceau : " + window.Sceau.sceau(etat.nom, etat.chaine) + " · " + etat.chaine.length + " maillon(s)"),
      el("small", "", "Attestation non officielle. La progression est contrôlée pour sa cohérence : elle ne prouve pas l'identité de l'auteur. Les notes sont déclarées par l'apprenant."));
    z.append(c);
    var actions = el("div", "jeu-sans-impression");
    function bouton(texte, f) { var x = el("button", "jeu-bouton", texte); x.type = "button"; x.onclick = f; actions.append(x); }
    bouton("Imprimer ou enregistrer en PDF", function () { window.print(); });
    bouton("Télécharger mon carnet", function () {
      var a = el("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({nom: etat.nom, chaine: etat.chaine}, null, 1)], {type: "application/json"}));
      a.download = "carnet-coder.json"; a.click();
    });
    var f = el("input"), msg = el("p"); f.type = "file"; f.accept = ".json"; f.setAttribute("aria-label", "Reprendre un carnet");
    f.onchange = function () {
      charger(f.files[0], msg, function (d) {
        if (window.Sceau.controler(d.chaine) >= 0) { msg.textContent = "Carnet refusé : il a été modifié."; return; }
        d.chaine = window.Sceau.fusionner(etat.chaine, d.chaine); d.nom = d.nom || etat.nom;
        restaurer(d); attestation(); peindre();
      });
    };
    actions.append(el("p", "", "Ajouter un carnet enregistré (ses réussites s'ajoutent à celles d'ici) :"), f, msg); z.append(actions);
  }
  function charger(fichier, msg, suite) {
    if (!fichier) return;
    fichier.text().then(function (t) {
      var d; try { d = JSON.parse(t); } catch (e) {}
      if (!d || !Array.isArray(d.chaine)) { msg.textContent = "Ce fichier n'est pas un carnet."; return; }
      suite(d);
    });
  }
  function restaurer(d) {
    var b = window.Sceau.bilan(d.chaine);
    etat.chaine = d.chaine; etat.nom = String(d.nom || "");
    Object.assign(etat.ex, b.ex); Object.assign(etat.sem, b.notes);
    Object.keys(b.missions).forEach(function (k) { ecrire(k + "-reussi", "oui"); ecrire(k, JSON.stringify(b.missions[k])); etat.attaques[k + "-vu"] = 1; });
    sauver();
  }
  // Rejoue la solution d'une mission avec le moteur de sa page
  function rejouer(mission, regles) {
    return fetch(racine + "genie/" + mission[1] + ".html").then(function (r) { return r.text(); }).then(function (t) {
      var src = new DOMParser().parseFromString(t, "text/html").getElementById("moteur").textContent;
      var eprouver = new Function(src + "\nreturn typeof MISSION !== 'undefined' ? MISSION.eprouver : eprouver;")();
      try { return !eprouver(regles).echec; } catch (e) { return false; }
    });
  }
  function verification() {
    var z = document.getElementById("verification");
    if (!z) return;
    var f = el("input"), res = el("div"); f.type = "file"; f.accept = ".json"; f.setAttribute("aria-label", "Carnet à vérifier");
    z.append(f, res);
    f.onchange = function () {
      res.replaceChildren(); var msg = el("p"); res.append(msg);
      charger(f.files[0], msg, function (d) {
        var k = window.Sceau.controler(d.chaine);
        if (k >= 0) { msg.textContent = "REFUSÉ : la chaîne est rompue au maillon " + (k + 1) + "."; return; }
        var b = window.Sceau.bilan(d.chaine), toutes = CLES.concat([BONUS]);
        msg.textContent = "Contrôle en cours...";
        Promise.all(Object.keys(b.missions).map(function (id) {
          var m = toutes.find(function (x) { return x[0] === id; });
          return m ? rejouer(m, b.missions[id]).then(function (ok) { return ok ? null : m[2]; }) : Promise.resolve(id);
        })).then(function (echecs) {
          echecs = echecs.filter(Boolean);
          msg.textContent = echecs.length ? "REFUSÉ : ces missions ne fonctionnent pas : " + echecs.join(", ") + "." : "COHÉRENT : chaîne intacte, missions rejouées avec succès.";
          var rapides = d.chaine.filter(function (m, i) { return i && m.t === "note" && d.chaine[i - 1].t === "note" && new Date(m.d) - new Date(d.chaine[i - 1].d) < 600000; }).length;
          res.append(el("p", "", "Nom : " + String(d.nom || "(vide)")), el("p", "", "Sceau attendu sur l'attestation : " + window.Sceau.sceau(String(d.nom || ""), d.chaine)),
            el("p", "", "Du " + jourFr(b.debut) + " au " + jourFr(b.fin) + ", " + d.chaine.length + " maillon(s)."), tableau(b));
          if (rapides) res.append(el("p", "", "À noter : " + rapides + " semaine(s) validée(s) moins de 10 minutes après la précédente."));
        }, function () { msg.textContent = "Impossible de rejouer les missions : vérifie la connexion."; });
      });
    };
  }
  window.Jeu = {mission: mission};
  function demarrer() {
    // Icône utilisée quand on ajoute le site à l'écran d'accueil d'un téléphone
    var icone = el("link"); icone.rel = "apple-touch-icon"; icone.href = racine + "apple-touch-icon.png"; document.head.append(icone);
    var entete = document.querySelector(".md-header__inner");
    if (entete) { var p = el("a", "jeu-puce"); p.href = racine; entete.insertBefore(p, entete.querySelector(".md-header__title").nextSibling); p.before(medailles()); }
    var page = location.pathname.match(/genie\/(\w+)\.html$/);
    if (page) {
      courante = CLES.concat([BONUS]).find(function (c) { return c[1] === page[1]; });
      var h1 = document.querySelector("h1");
      if (courante && h1) {
        var t = window.MISSIONS[courante[0]];
        h1.after(explications(["Pourquoi ?", "Comment jouer"], t.slice(0, 2)));
        var haut = el("div", "jeu-haut"), r = el("a", "", "Carte du parcours"), pu = el("span", "jeu-puce"); r.href = racine; var droite = el("div", "jeu-droite"); droite.append(medailles(), pu); haut.append(r, droite); document.body.prepend(haut);
      }
    }
    if (/\/passerelle(\/|\.html)/.test(location.pathname)) passerelle();
    var s = location.pathname.match(/semaines\/s(\d\d)(\/|\.html)/);
    if (s) semaine(Number(s[1]));
    var md = location.pathname.match(/modules\/(objets|pro\d|algo|graphes|projet|react|(?:ts|web|api)(?=\/|\.html))(\/|\.html)/);
    if (md) semaine(19, md[1]);
    peindre();
    tirage();
    reviser();
    attestation();
    verification();
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", demarrer); else demarrer();
  addEventListener("pageshow", function (e) { if (e.persisted) location.reload(); });
})();
