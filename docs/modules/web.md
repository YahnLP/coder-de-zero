# Une vraie page web : mise en page et interaction

**Objectif.** Placer les éléments, s'adapter au téléphone et faire réagir la page. Tu vois le résultat.

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### Une page, trois rôles

Une page web combine trois langages, chacun avec sa mission. Pense à une maison.

| Langage | Rôle | Dans la maison |
|---|---|---|
| **HTML** | le contenu et sa structure | les murs et les pièces |
| **CSS** | l'apparence et la disposition | la peinture et l'ameublement |
| **JavaScript** | les réactions | l'électricité : on appuie, ça s'allume |

```html
<style> h1 { color: teal; } </style>
<h1>Bonjour</h1>
<script> console.log("prêt"); </script>
```

- `<h1>Bonjour</h1>` crée un titre.
- Entre `<style>` et `</style>`, la règle le colore.
- Entre `<script>` et `</script>`, le code s'exécute à l'ouverture de la page. `console.log` écrit dans les outils du navigateur, pas dans la page.

Commence toujours par le **contenu**, puis la présentation, puis les réactions.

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

Par défaut, les blocs s'**empilent** les uns sous les autres. Pour les mettre côte à côte, on agit sur leur **parent**, la boîte qui les contient.

```html
<nav class="menu">
  <strong>Accueil</strong>
  <a href="#">Connexion</a>
</nav>
```

```css
.menu { display: flex; justify-content: space-between; gap: 8px; }
```

| Propriété | Effet |
|---|---|
| `display: flex` | les enfants se rangent en ligne |
| `justify-content: space-between` | le premier à gauche, le dernier à droite |
| `justify-content: center` | tout au milieu |
| `gap: 8px` | un espace entre les enfants |
| `flex-direction: column` | en colonne au lieu d'une ligne |

C'est comme ranger des livres sur une étagère : tu donnes la règle à l'étagère, pas à chaque livre.

`.menu` vise les éléments de classe `menu`. `px` est l'unité de base, le pixel.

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

La plupart des visites se font sur téléphone. Une page doit **s'adapter** : une colonne sur petit écran, plusieurs sur grand.

`display: grid` découpe une boîte en colonnes. `1fr` signifie « une part de la place disponible » : `1fr 1fr` donne deux colonnes égales.

```css
.galerie { display: grid; grid-template-columns: 1fr; }

@media (min-width: 600px) {
  .galerie { grid-template-columns: 1fr 1fr; }
}
```

La règle `@media` se lit : « **seulement si** la fenêtre fait au moins 600 pixels de large ».

| Largeur | Colonnes |
|---|---|
| 360 px (téléphone) | 1 |
| 900 px (ordinateur) | 2 |

On écrit d'abord la version **téléphone**, puis on ajoute ce qui change sur grand écran. Pense aussi à `<meta name="viewport" content="width=device-width">` dans une vraie page, sinon le téléphone la dézoome.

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

Pour qu'il se passe quelque chose, le script suit trois temps : **choisir** un élément, **écouter** un geste, **modifier** la page.

```js
const bouton = document.querySelector("#ok");
bouton.addEventListener("click", () => {
  bouton.textContent = "Merci";
});
```

| Ligne | Sens |
|---|---|
| `querySelector("#ok")` | trouve l'élément dont l'`id` est `ok` |
| `addEventListener("click", …)` | « quand on clique, fais ceci » |
| `textContent = …` | remplace le texte |

`querySelector` utilise les mêmes désignations que CSS : `#ok` pour un identifiant, `.menu` pour une classe, `li` pour une balise.

**Sécurité.** `innerHTML` interprète le texte comme des balises : une saisie malveillante pourrait exécuter du code. Pour afficher ce qu'une personne a écrit, utilise toujours `textContent`.

<div class="jeu-quiz" data-id="webq4" data-bonne="1" data-oui="Oui : c&#x27;est une faille (semaine 30)." data-non="Que se passe-t-il si la saisie contient des balises ?">
<p><strong>À toi :</strong> pourquoi éviter innerHTML avec une saisie ?</p>
<button type="button" data-choix="0">C&#x27;est plus lent</button>
<button type="button" data-choix="1">La saisie pourrait être exécutée comme du code</button>
<button type="button" data-choix="2">Le texte devient invisible</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Une page utilisable par tout le monde

Une page est **accessible** quand on peut l'utiliser sans la voir, ou sans souris.

```html
<label for="prenom">Prénom</label>
<input id="prenom" type="text">
<button type="button">Valider</button>
```

- Chaque champ a un `label` relié par `for` et `id`.
- Utilise un vrai `button` : il s'active au clavier. Un `div` cliquable, non.
- Chaque image utile a un texte `alt`.
- Le texte doit bien **contraster** avec le fond, et la couleur ne doit pas être le seul signal.

Essaie ta page avec la seule touche **Tab**.

<div class="jeu-quiz" data-id="webq5" data-bonne="1" data-oui="Oui : il fonctionne aussi au clavier." data-non="Lequel s&#x27;atteint avec la touche Tab ?">
<p><strong>À toi :</strong> quel élément choisir pour une action à cliquer ?</p>
<button type="button" data-choix="0">un <code>div</code></button>
<button type="button" data-choix="1">un <code>button</code></button>
<button type="button" data-choix="2">une image</button>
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
