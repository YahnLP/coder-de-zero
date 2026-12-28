# React : construire une interface

**Objectif.** Découper un écran en composants qui se mettent à jour tout seuls. Tu vois le résultat dans la page.

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### Un composant

Modifier une grande page élément par élément devient vite ingérable. **React** propose de la découper en **composants**, des briques réutilisables : un bouton, une fiche, une liste.

Un composant est une **fonction** qui rend un morceau d'écran. On l'écrit en **JSX**, une notation qui ressemble à du HTML à l'intérieur du code.

```tsx
function Salut({ nom }: { nom: string }) {
  return <p>Salut {nom}</p>;
}
// utilisation : <Salut nom="Ada" />
```

| Morceau | Sens |
|---|---|
| `Salut` | le nom, avec une **majuscule** |
| `{ nom }` | la valeur reçue, appelée **prop** |
| `{ nom: string }` | son type |
| `{nom}` dans le JSX | « insère ici la valeur » |

Le même composant sert plusieurs fois : `<Salut nom="Ada" />` puis `<Salut nom="Bob" />`. C'est une fonction avec des paramètres, écrite comme une balise.

<div class="jeu-quiz" data-id="reactq1" data-bonne="0" data-oui="Oui." data-non="Sans elles, on lirait le mot « nom ».">
<p><strong>À toi :</strong> à quoi servent les accolades dans {nom} ?</p>
<button type="button" data-choix="0">À insérer une valeur JavaScript</button>
<button type="button" data-choix="1">À écrire un commentaire</button>
<button type="button" data-choix="2">À mettre en gras</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Une liste

Les données arrivent souvent sous forme de tableau. Plutôt que d'écrire un élément par ligne, on **transforme** chaque donnée en morceau d'écran avec `map` (semaine 12).

```tsx
const noms = ["Ada", "Bob"];

function Liste() {
  return (
    <ul>
      {noms.map((n) => <li key={n}>{n}</li>)}
    </ul>
  );
}
```

Cela produit une liste de deux éléments. Ajoute un nom au tableau, une ligne apparaît.

**La `key`** est une étiquette unique pour chaque élément. Quand la liste change, React sait ainsi lequel a été ajouté, retiré ou déplacé, comme des dossards dans une course.

Choisis quelque chose de stable, comme un identifiant. Le numéro de place convient mal dès que l'on supprime ou réordonne.

<div class="jeu-quiz" data-id="reactq2" data-bonne="1" data-oui="Oui." data-non="Pense à deux éléments qui changent de place.">
<p><strong>À toi :</strong> à quoi sert key ?</p>
<button type="button" data-choix="0">À chiffrer le texte</button>
<button type="button" data-choix="1">À reconnaître chaque élément</button>
<button type="button" data-choix="2">À trier la liste</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### L'état

Une variable ordinaire peut changer sans que l'écran bouge : React ne le sait pas. L'**état** est une mémoire que React surveille.

```tsx
import { useState } from "react";

function Compteur() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}
```

`useState(0)` crée une valeur qui commence à 0, et rend deux choses :

| Nom | Rôle |
|---|---|
| `n` | la valeur actuelle |
| `setN` | la fonction qui la change |

Au clic, `setN(n + 1)` enregistre la nouvelle valeur, puis React **rappelle le composant** et met l'écran à jour.

Tu ne modifies plus la page toi-même : tu changes l'état, l'affichage suit. C'est la méthode de la semaine 14, automatisée.

<div class="jeu-quiz" data-id="reactq3" data-bonne="2" data-oui="Oui." data-non="Modifier la variable ne prévient pas React.">
<p><strong>À toi :</strong> que faut-il appeler pour que l&#x27;écran change ?</p>
<button type="button" data-choix="0">n = n + 1</button>
<button type="button" data-choix="1">refresh()</button>
<button type="button" data-choix="2">setN</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Ne pas modifier, remplacer

Pour savoir si un tableau a changé, React regarde s'il s'agit **d'un autre tableau**. Si tu modifies l'ancien, il croit que rien ne s'est passé (semaine 6 : deux noms, une seule liste).

```
liste.push(x);
setListe(liste);            // même tableau : écran inchangé

setListe([...liste, x]);    // nouveau tableau : écran mis à jour
```

`...liste` recopie tous les éléments dans le nouveau.

| Pour | Écris |
|---|---|
| ajouter | `[...liste, x]` |
| retirer | `liste.filter((e) => e !== x)` |
| modifier | `liste.map((e) => e === ancien ? nouveau : e)` |

**Partager un état.** Si deux composants ont besoin de la même valeur, place l'état dans leur **parent**. Il la leur transmet en props, avec une fonction pour demander un changement.

<div class="jeu-quiz" data-id="reactq4" data-bonne="0" data-oui="Oui : c&#x27;est le même tableau." data-non="React compare l&#x27;ancien et le nouveau.">
<p><strong>À toi :</strong> liste.push(x) puis setListe(liste) :</p>
<button type="button" data-choix="0">React ne voit pas de changement</button>
<button type="button" data-choix="1">La liste se vide</button>
<button type="button" data-choix="2">C&#x27;est la bonne méthode</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Formulaire et effet

Dans un **champ contrôlé**, la valeur affichée vient de l'état, et chaque frappe met l'état à jour.

```tsx
import { useEffect, useState } from "react";

export default function App() {
  const [nom, setNom] = useState("");

  useEffect(() => {
    document.title = nom || "Bienvenue";
  }, [nom]);

  return (
    <label>
      Ton nom
      <input value={nom} onChange={(e) => setNom(e.target.value)} />
    </label>
  );
}
```

`useEffect` exécute une action **après** l'affichage : titre de la page, appel à un serveur, minuterie. La liste `[nom]` dit : « recommence quand `nom` change ». Avec `[]`, une seule fois.

<div class="jeu-quiz" data-id="reactq5" data-bonne="1" data-oui="Oui : rien ne le fait recommencer." data-non="La liste vide ne contient rien qui change.">
<p><strong>À toi :</strong> avec <code>[]</code>, quand l'effet s'exécute-t-il ?</p>
<button type="button" data-choix="0">à chaque frappe</button>
<button type="button" data-choix="1">une fois, au premier affichage</button>
<button type="button" data-choix="2">jamais</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

## 3. S'entraîner

Code dans la page. Sur ton ordinateur : `npm ci` une fois, puis `python verifier.py react`.

### Exercice 1 : Les props

Affiche deux livres différents avec le même composant : Dune (600) et Emma (450).

Résultat attendu :

```
Dune (600 pages)
Emma (450 pages)
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```tsx
function Carte({ titre, pages }: { titre: string; pages: number }) {
  return <li>{titre} ({pages} pages)</li>;
}

export default function App() {
  return (
    <ul>
      <Carte titre="Dune" pages={600} />
      <Carte titre="Emma" pages={450} />
    </ul>
  );
}
```

</details>

### Exercice 2 : La liste

Affiche tous les articles.

Résultat attendu :

```
pain
lait
riz
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```tsx
const courses = ["pain", "lait", "riz"];

export default function App() {
  return (
    <ul>
      {courses.map((c) => <li key={c}>{c}</li>)}
    </ul>
  );
}
```

</details>

### Exercice 3 : L'état

Fais fonctionner les deux boutons.

Avec les actions

```
cliquer Ajouter
cliquer Remettre à zéro
```

le résultat est

```
Total : 0
Ajouter
Remettre à zéro
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```tsx
import { useState } from "react";

export default function App() {
  const [total, setTotal] = useState(0);
  return (
    <div>
      <p>Total : {total}</p>
      <button onClick={() => setTotal(total + 1)}>Ajouter</button>
      <button onClick={() => setTotal(0)}>Remettre à zéro</button>
    </div>
  );
}
```

</details>

### Exercice 4 : Le formulaire

La tâche saisie doit apparaître, puis le champ se vider. Un champ vide n'ajoute rien.

Avec les actions

```
saisir Pain
cliquer Ajouter
saisir Lait
cliquer Ajouter
cliquer Ajouter
```

le résultat est

```
Ajouter
Pain
Lait
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```tsx
import { useState } from "react";

export default function App() {
  const [taches, setTaches] = useState<string[]>([]);
  const [texte, setTexte] = useState("");

  function ajouter() {
    if (texte === "") return;
    setTaches([...taches, texte]);
    setTexte("");
  }

  return (
    <div>
      <input value={texte} onChange={(e) => setTexte(e.target.value)} />
      <button onClick={ajouter}>Ajouter</button>
      <ul>
        {taches.map((t, i) => <li key={i}>{t}</li>)}
      </ul>
    </div>
  );
}
```

</details>

### Exercice 5 : L'état partagé

Deux boutons, un seul total.

Avec les actions

```
cliquer Voter (0)
cliquer Voter (1)
```

le résultat est

```
Voter (2)
Voter (2)
Total : 2
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```tsx
import { useState } from "react";

function Compteur({ valeur, onPlus }: { valeur: number; onPlus: () => void }) {
  return <button onClick={onPlus}>Voter ({valeur})</button>;
}

export default function App() {
  const [votes, setVotes] = useState(0);
  // Deux boutons Voter doivent partager le même total, affiché dessous.
  return (
    <div>
      <Compteur valeur={votes} onPlus={() => setVotes(votes + 1)} />
      <Compteur valeur={votes} onPlus={() => setVotes(votes + 1)} />
      <p>{votes === 0 ? "Aucun vote" : "Total : " + votes}</p>
    </div>
  );
}
```

</details>

## 4. Créer

Crée une vraie application : `npm create vite@latest mon-appli -- --template react-ts`, puis `npm install` et `npm run dev`. Refais ta liste de tâches, découpée en trois composants, et mets-la sur GitHub.

## 5. Se noter sur 20

| Critère | Points |
|---|---|
| Exercices réussis | 12 |
| Projet qui fonctionne sans erreur de type | 8 |

On valide à partir de 14.
