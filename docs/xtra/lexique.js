// Les commandes du lexique sont soulignées ; une bulle les explique au survol ou au toucher.
(function () {
  "use strict";
  var racine = new URL("..", document.currentScript.src).href;
  var MONDES = {python: "Python", py: "Python", javascript: "JavaScript", js: "JavaScript", typescript: "TypeScript", ts: "TypeScript",
    tsx: "TypeScript", jsx: "JavaScript", java: "Java", sql: "SQL", c: "C", bash: "Terminal", sh: "Terminal", powershell: "Terminal"};
  var bulle, cible = null;

  function mondeDe(bloc) {
    var m = bloc && bloc.className.match(/language-(\w+)/);
    return m ? MONDES[m[1]] || null : undefined;
  }
  // TypeScript reprend aussi les mots de JavaScript
  function chercher(lexique, monde, mot) {
    var liste = monde === "TypeScript" ? ["TypeScript", "JavaScript"] : [monde];
    for (var m of liste) {
      if (lexique[m] && Object.prototype.hasOwnProperty.call(lexique[m], mot)) return lexique[m][mot];
    }
    return null;
  }
  function marquer(el, mot, sens) {
    el.classList.add("lexique");
    el.tabIndex = 0;
    el.dataset.mot = mot;
    el.dataset.sens = sens;
  }

  function fermer() {
    if (!cible) return;
    cible.removeAttribute("aria-describedby");
    cible = null;
    bulle.hidden = true;
  }
  function ouvrir(el) {
    cible = el;
    el.setAttribute("aria-describedby", "bulle-lexique");
    bulle.replaceChildren();
    var titre = document.createElement("strong"), texte = document.createElement("span"), lien = document.createElement("a");
    titre.textContent = el.dataset.mot;
    texte.textContent = el.dataset.sens;
    lien.textContent = "Voir le lexique";
    lien.href = racine + "lexique/";
    if (location.pathname.endsWith(".html")) lien.href = racine + "lexique.html";
    bulle.append(titre, texte, lien);
    bulle.hidden = false;
    var r = el.getBoundingClientRect(), largeur = bulle.offsetWidth, hauteur = bulle.offsetHeight;
    var gauche = Math.min(Math.max(8, r.left), document.documentElement.clientWidth - largeur - 8);
    var haut = r.bottom + 6 + hauteur > window.innerHeight ? r.top - hauteur - 6 : r.bottom + 6;
    bulle.style.left = gauche + "px";
    bulle.style.top = haut + "px";
  }

  function preparer(lexique) {
    var article = document.querySelector(".md-content__inner");
    if (!article || /\/lexique(\/|\.html)/.test(location.pathname)) return;
    var blocs = Array.from(article.querySelectorAll("div.highlight"));
    // Le langage de la page : celui de la majorité de ses programmes
    var comptes = {};
    blocs.forEach(function (b) { var m = mondeDe(b); if (m && m !== "Terminal") comptes[m] = (comptes[m] || 0) + 1; });
    var page = Object.keys(comptes).sort(function (a, b) { return comptes[b] - comptes[a]; })[0] || "Python";

    article.querySelectorAll("code").forEach(function (code) {
      if (code.closest("pre, a, button, h1, h2, h3")) return;
      var texte = code.textContent.trim();
      var appel = texte.match(/^(?:\w+\.)*\.?([A-Za-z_]\w*)\s*\(.*\)$/);
      var mot = appel ? appel[1] : texte;
      var sens = chercher(lexique, page, mot), premier = texte.split(/[\s.(]/)[0];
      // « raise ValueError(...) » ou « pip install » : on explique le premier mot
      if (!sens) { mot = premier; sens = chercher(lexique, page, mot); }
      if (!sens && /\s/.test(texte)) sens = chercher(lexique, "Terminal", mot);
      if (sens) marquer(code, mot, sens);
    });

    blocs.forEach(function (bloc) {
      var monde = mondeDe(bloc);
      if (monde === null) return; // un affichage, pas un programme
      var vus = new Set();
      bloc.querySelectorAll("code span[class]").forEach(function (s) {
        // Ni les commentaires, ni les textes, ni les nombres
        if (/^(c|s|m)/.test(s.className)) return;
        var mot = s.textContent.trim(), sens = chercher(lexique, monde || page, mot);
        if (!sens || vus.has(mot)) return;
        vus.add(mot);
        marquer(s, mot, sens);
      });
    });
  }

  function demarrer() {
    fetch(racine + "lexique.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (lexique) {
      if (!lexique) return;
      bulle = document.createElement("div");
      bulle.id = "bulle-lexique";
      bulle.setAttribute("role", "tooltip");
      bulle.hidden = true;
      document.body.append(bulle);
      preparer(lexique);
      var souris = window.matchMedia("(hover: hover)").matches, attente;
      document.addEventListener("mouseover", function (e) {
        if (!souris) return;
        var el = e.target.closest(".lexique");
        if (el || bulle.contains(e.target)) { clearTimeout(attente); if (el && el !== cible) { fermer(); ouvrir(el); } }
        else if (cible) { clearTimeout(attente); attente = setTimeout(fermer, 250); }
      });
      document.addEventListener("click", function (e) {
        var el = e.target.closest(".lexique");
        if (el) { if (el === cible && !souris) return fermer(); fermer(); return ouvrir(el); }
        if (!bulle.contains(e.target)) fermer();
      });
      document.addEventListener("focusin", function (e) { if (e.target.classList.contains("lexique") && e.target.matches(":focus-visible") && e.target !== cible) { fermer(); ouvrir(e.target); } });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") fermer(); });
      window.addEventListener("scroll", fermer, {passive: true});
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer); else demarrer();
})();
