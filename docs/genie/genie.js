// Interface commune aux missions. Chaque mission définit MISSION.
(function () {
  const {cle, conditions, actions, evenements, eprouver, bilan} = MISSION;
  const regles = Object.fromEntries(Object.keys(evenements).map(k => [k, []]));
  const lire = c => { try { return localStorage.getItem(c); } catch (e) { return null; } };
  const garder = (c, v) => { try { localStorage.setItem(c, v); } catch (e) {} };
  try {
    const sauve = JSON.parse(lire(cle));
    for (const k in regles) regles[k] = (sauve?.[k] || []).filter(e => actions[k][e.action] && conditions[k][e.si]);
  } catch (e) {}
  const libre = document.getElementById("libre");
  libre.value = lire(cle + "-libre") || "";
  libre.addEventListener("input", () => garder(cle + "-libre", libre.value));
  let essais = 0;
  const el = (nom, texte) => { const e = document.createElement(nom); if (texte) e.textContent = texte; return e; };
  function liste(options, valeur, etiquette, change) {
    const s = el("select"); s.setAttribute("aria-label", etiquette);
    for (const [v, t] of Object.entries(options)) s.add(new Option(t, v, false, v === valeur));
    s.onchange = () => change(s.value);
    return s;
  }
  function bouton(texte, etiquette, action) {
    const b = el("button", texte); b.type = "button"; b.setAttribute("aria-label", etiquette); b.onclick = action; return b;
  }
  function afficher() {
    garder(cle, JSON.stringify(regles));
    const zone = document.getElementById("regles"); zone.replaceChildren();
    for (const k in regles) {
      const f = el("fieldset"); f.append(el("legend", evenements[k]));
      regles[k].forEach((e, i) => {
        const d = el("div"); d.className = "etape"; d.append(el("span", (i + 1) + "."));
        if (Object.keys(conditions[k]).length > 1) d.append(liste(conditions[k], e.si, "Condition", v => { e.si = v; afficher(); }));
        d.append(liste(actions[k], e.action, "Action", v => { e.action = v; afficher(); }));
        d.append(bouton("Monter", "Monter l'étape " + (i + 1), () => { if (i) { [regles[k][i - 1], regles[k][i]] = [e, regles[k][i - 1]]; afficher(); } }));
        d.append(bouton("Retirer", "Retirer l'étape " + (i + 1), () => { regles[k].splice(i, 1); afficher(); }));
        f.append(d);
      });
      f.append(bouton("Ajouter une étape", "Ajouter une étape", () => { regles[k].push({si: "toujours", action: Object.keys(actions[k])[0]}); afficher(); }));
      zone.append(f);
    }
  }
  document.getElementById("lancer").onclick = () => {
    const r = eprouver(regles); essais++;
    if (!r.echec && !window.Jeu) garder(cle + "-reussi", "oui");
    const z = document.getElementById("resultat"); z.replaceChildren();
    z.append(el("h2", r.echec ? "Attaque : " + r.echec.nom : "Le génie s'incline"));
    if (r.echec) {
      const t = r.echec.recit;
      (t.length > 30 ? [...t.slice(0, 15), "[...]", ...t.slice(-10)] : t).forEach(x => z.append(el("div", x)));
      const p = el("p"); p.append(el("strong", r.echec.message)); z.append(p);
    } else z.append(el("p", bilan + " Essais depuis l'ouverture de la page : " + essais + "."));
    if (r.reussies.length) {
      z.append(el("p", "Tes tests réussis :"));
      const ul = el("ul"); r.reussies.forEach(n => ul.append(el("li", n))); z.append(ul);
    }
    if (window.Jeu) Jeu.mission(cle, !r.echec);
    z.focus();
  };
  afficher();
})();
