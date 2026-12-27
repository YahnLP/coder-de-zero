# React : construire une interface

**Objectif.** Découper un écran en composants qui se mettent à jour tout seuls. Tu vois le résultat dans la page.

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### Un composant

Un **composant** est une fonction qui renvoie un morceau d'écran, écrit en **JSX**. Ses réglages sont les **props**.

```tsx
function Salut({ nom }: { nom: string }) {
  return <p>Salut {nom}</p>;
}
// utilisation : <Salut nom="Ada" />
```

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

On transforme un tableau en éléments avec `map`. Chaque élément reçoit une `key` unique, pour que React le reconnaisse.

```tsx
{noms.map((n) => <li key={n}>{n}</li>)}
```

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

Une variable ordinaire ne rafraîchit pas l'écran. L'**état** le fait :

```tsx
const [n, setN] = useState(0);
<button onClick={() => setN(n + 1)}>{n}</button>
```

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

Pour un tableau en état, on en fournit un **nouveau** : `setListe([...liste, x])`. Quand deux composants partagent une valeur, l'état monte dans leur parent.

<div class="jeu-quiz" data-id="reactq4" data-bonne="0" data-oui="Oui : c&#x27;est le même tableau." data-non="React compare l&#x27;ancien et le nouveau.">
<p><strong>À toi :</strong> liste.push(x) puis setListe(liste) :</p>
<button type="button" data-choix="0">React ne voit pas de changement</button>
<button type="button" data-choix="1">La liste se vide</button>
<button type="button" data-choix="2">C&#x27;est la bonne méthode</button>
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
