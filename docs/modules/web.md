# Une vraie page web : mise en page et interaction

**Objectif.** Placer les éléments, s'adapter au téléphone et faire réagir la page. Tu vois le résultat.

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### Une page, trois rôles

**HTML** décrit le contenu, **CSS** la présentation, **JavaScript** les réactions.

```html
<style> h1 { color: teal; } </style>
<h1>Bonjour</h1>
<script> console.log("prêt"); </script>
```

<div class="jeu-quiz" data-id="webq1" data-bonne="0" data-oui="Oui." data-non="La présentation a son propre langage.">
<p><strong>À toi :</strong> pour changer la couleur d&#x27;un titre, on écrit surtout :</p>
<button type="button" data-choix="0">du CSS</button>
<button type="button" data-choix="1">du HTML</button>
<button type="button" data-choix="2">du SQL</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Aligner avec flex

`display: flex` place les enfants **côte à côte**. `justify-content` répartit l'espace, `gap` les sépare.

```css
.menu { display: flex; justify-content: space-between; gap: 8px; }
```

<div class="jeu-quiz" data-id="webq2" data-bonne="1" data-oui="Oui : le parent organise ses enfants." data-non="Qui décide du placement ?">
<p><strong>À toi :</strong> où écrit-on display: flex ?</p>
<button type="button" data-choix="0">Sur chaque enfant</button>
<button type="button" data-choix="1">Sur le parent</button>
<button type="button" data-choix="2">Sur la balise script</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Grille et petit écran

Une **grille** définit des colonnes. Une **media query** change les règles selon la largeur.

```css
.galerie { display: grid; grid-template-columns: 1fr; }
@media (min-width: 600px) {
  .galerie { grid-template-columns: 1fr 1fr; }
}
```

<div class="jeu-quiz" data-id="webq3" data-bonne="2" data-oui="Oui." data-non="360 est-il au moins égal à 600 ?">
<p><strong>À toi :</strong> sur un écran de 360 px, combien de colonnes ici ?</p>
<button type="button" data-choix="0">Deux</button>
<button type="button" data-choix="1">Zéro</button>
<button type="button" data-choix="2">Une</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Faire réagir

On **choisit** un élément, on **écoute** un geste, on **modifie** la page.

```js
const bouton = document.querySelector("#ok");
bouton.addEventListener("click", () => {
  bouton.textContent = "Merci";
});
```

Pour afficher ce qu'une personne a saisi : `textContent`, jamais `innerHTML`.

<div class="jeu-quiz" data-id="webq4" data-bonne="1" data-oui="Oui : c&#x27;est une faille (semaine 30)." data-non="Que se passe-t-il si la saisie contient des balises ?">
<p><strong>À toi :</strong> pourquoi éviter innerHTML avec une saisie ?</p>
<button type="button" data-choix="0">C&#x27;est plus lent</button>
<button type="button" data-choix="1">La saisie pourrait être exécutée comme du code</button>
<button type="button" data-choix="2">Le texte devient invisible</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

## 3. S'entraîner

Écris la page dans l'éditeur : l'aperçu montre le résultat. La vérification se fait **dans la page** (elle a besoin d'un navigateur).

### Exercice 1 : La barre

Place le nom à gauche et « Connexion » à droite, sur la même ligne.

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```html
<style>
  body { margin: 0; font-family: sans-serif; }
  .barre { display: flex; justify-content: space-between; padding: 8px; }
</style>

<nav class="barre">
  <strong>Ma bibliothèque</strong>
  <a href="#">Connexion</a>
</nav>
```

</details>

### Exercice 2 : La grille

Affiche les trois livres sur **trois colonnes**.

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```html
<style>
  body { margin: 0; font-family: sans-serif; }
  article { border: 1px solid gray; padding: 8px; }
  .catalogue { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
</style>

<main class="catalogue">
  <article>Dune</article>
  <article>Emma</article>
  <article>Ubik</article>
</main>
```

</details>

### Exercice 3 : Le petit écran

**Une** colonne sur téléphone, **trois** à partir de 700 px.

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```html
<style>
  body { margin: 0; font-family: sans-serif; }
  article { border: 1px solid gray; padding: 8px; }
  .catalogue { display: grid; grid-template-columns: 1fr; gap: 8px; }
  @media (min-width: 700px) {
    .catalogue { grid-template-columns: repeat(3, 1fr); }
  }
</style>

<main class="catalogue">
  <article>Dune</article>
  <article>Emma</article>
  <article>Ubik</article>
</main>
```

</details>

### Exercice 4 : Le compteur

Le total affiché doit suivre les clics.

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```html
<style>
  body { margin: 0; font-family: sans-serif; }
</style>

<p id="total">0</p>
<button id="plus">Ajouter</button>

<script>
let total = 0;
document.querySelector("#plus").addEventListener("click", () => {
  total = total + 1;
  document.querySelector("#total").textContent = total;
});
</script>
```

</details>

### Exercice 5 : Le formulaire

Ajoute le titre à la liste, sans recharger la page, puis vide le champ. Un champ vide n'ajoute rien. Une saisie contenant des balises doit s'afficher telle quelle.

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```html
<style>
  body { margin: 0; font-family: sans-serif; }
</style>

<form id="ajout">
  <input id="titre" aria-label="Titre">
  <button>Ajouter</button>
</form>
<ul id="liste"></ul>

<script>
document.querySelector("#ajout").addEventListener("submit", (evenement) => {
  evenement.preventDefault(); // sinon la page se recharge
  const champ = document.querySelector("#titre");
  if (champ.value === "") return;
  const ligne = document.createElement("li");
  ligne.textContent = champ.value; // jamais innerHTML avec une saisie
  document.querySelector("#liste").append(ligne);
  champ.value = "";
});
</script>
```

</details>

## 4. Créer

Refais l'écran de ta liste de tâches : barre en haut, cartes en grille, lisible sur téléphone. Publie-la avec GitHub Pages.

## 5. Se noter sur 20

| Critère | Points |
|---|---|
| Exercices réussis | 12 |
| Projet qui fonctionne | 8 |

On valide à partir de 14.
