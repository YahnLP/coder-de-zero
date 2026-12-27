# Coder en partant de zéro

Un parcours en ligne pour débutant complet : apprendre à construire des programmes, puis à passer d'un langage à un autre. Il se suffit à lui-même : cours, exercices, corrigés et correcteur sont dans ce dépôt.

**Nouveau ici ? Lis d'abord [Avant de commencer](presentation.md) :** le principe, le temps à prévoir et les efforts attendus.

!!! tip "Commencer ici, sans rien installer"
    Avant tout langage, affronte le [génie de mauvaise foi](genie/bibliotheque.html) : sept missions pour saisir ce qu'est un programme et un algorithme.

## Tes missions

<p id="bilan-missions">Sept missions à réussir.</p>
<ol id="missions">
<li data-mission="genie-biblio"><a href="genie/bibliotheque.html">La bibliothèque</a> : <span>à faire</span></li>
<li data-mission="genie-portier"><a href="genie/portier.html">Le portier</a> : <span>à faire</span></li>
<li data-mission="genie-annuaire"><a href="genie/annuaire.html">Un nom parmi un million</a> : <span>à faire</span></li>
<li data-mission="genie-change"><a href="genie/changement.html">Le client change d'avis</a> : <span>à faire</span></li>
<li data-mission="genie-comptoir"><a href="genie/comptoir.html">Le comptoir</a> : <span>à faire</span></li>
<li data-mission="genie-monnaie"><a href="genie/monnaie.html">Rendre la monnaie</a> : <span>à faire</span></li>
<li data-mission="genie-tri"><a href="genie/tri.html">L'étagère en désordre</a> : <span>à faire</span></li>
</ol>

<small>La progression reste enregistrée dans ce navigateur seulement.</small>

<script>
window.addEventListener("pageshow", function () {
  var lignes = document.querySelectorAll("#missions li"), n = 0;
  lignes.forEach(function (li) {
    var ok = false;
    try { ok = localStorage.getItem(li.dataset.mission + "-reussi") === "oui"; } catch (e) {}
    if (ok) n++;
    li.querySelector("span").textContent = ok ? "réussie" : "à faire";
  });
  document.getElementById("bilan-missions").textContent = n + " mission(s) réussie(s) sur " + lignes.length + ".";
});
</script>

## Une semaine type

<figure class="graphe diagramme">
<svg viewBox="0 0 720 70" role="img" aria-label="Cycle d'une semaine : prévoir, comprendre, s'entraîner, créer, se noter">
<rect x="2" y="14" width="128" height="42" rx="8"/><text x="66" y="40">Prévoir</text>
<path d="M130 35h18m-6-5l6 5-6 5"/>
<rect x="148" y="14" width="128" height="42" rx="8"/><text x="212" y="40">Comprendre</text>
<path d="M276 35h18m-6-5l6 5-6 5"/>
<rect x="294" y="14" width="128" height="42" rx="8"/><text x="358" y="40">S'entraîner</text>
<path d="M422 35h18m-6-5l6 5-6 5"/>
<rect x="440" y="14" width="128" height="42" rx="8"/><text x="504" y="40">Créer</text>
<path d="M568 35h18m-6-5l6 5-6 5"/>
<rect x="586" y="14" width="128" height="42" rx="8"/><text x="650" y="40">Se noter</text>
</svg>
</figure>

Compter 8 à 10 heures par semaine. Après les missions et la passerelle viennent 38 semaines : Python (1 à 10), JavaScript (11 à 16), Java et SQL (17 à 24), autres logiques (25 à 30), puis l'autonomie dans un langage inconnu (31 à 38).

!!! warning "Statut : à valider"
    Le contenu et le rythme n'ont pas encore été essayés avec des apprenants.
