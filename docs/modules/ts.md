# TypeScript : des types qui préviennent les erreurs

**Objectif.** Écrire du JavaScript dont les erreurs sont signalées avant l'exécution.

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### Annoncer les types

TypeScript est du JavaScript avec des **types** :

```ts
function saluer(nom: string, fois: number): string {
  return ("Salut " + nom + " ").repeat(fois);
}
```

Si l'appel ne respecte pas les types, le programme est refusé **avant** de s'exécuter.

<div class="jeu-quiz" data-id="tsq1" data-bonne="1" data-oui="Oui : l&#x27;erreur est vue avant." data-non="3 n&#x27;est pas un texte.">
<p><strong>À toi :</strong> que fait TypeScript avec saluer(3, 2) ?</p>
<button type="button" data-choix="0">Il affiche 3 deux fois</button>
<button type="button" data-choix="1">Il refuse avant l&#x27;exécution</button>
<button type="button" data-choix="2">Il plante au milieu du programme</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Décrire un objet

Une **interface** décrit les propriétés attendues :

```ts
interface Eleve {
  nom: string;
  note?: number; // le ? : peut manquer
}
```

<div class="jeu-quiz" data-id="tsq2" data-bonne="0" data-oui="Oui." data-non="Le point d&#x27;interrogation marque ce qui peut manquer.">
<p><strong>À toi :</strong> que signifie note?: number ?</p>
<button type="button" data-choix="0">note est facultative</button>
<button type="button" data-choix="1">note vaut zéro</button>
<button type="button" data-choix="2">note peut être un texte</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Plusieurs possibilités

`string | number` veut dire l'un **ou** l'autre. Teste le type avant d'utiliser ce qui n'appartient qu'à l'un :

```ts
if (typeof x === "string") { x.toUpperCase(); }
```

De même, `find` renvoie parfois `undefined` : TypeScript t'oblige à le prévoir.

<div class="jeu-quiz" data-id="tsq3" data-bonne="1" data-oui="Oui." data-non="Que se passe-t-il si le nom n&#x27;existe pas ?">
<p><strong>À toi :</strong> pourquoi tester article === undefined ?</p>
<button type="button" data-choix="0">Pour aller plus vite</button>
<button type="button" data-choix="1">Parce que la recherche peut ne rien trouver</button>
<button type="button" data-choix="2">Parce que undefined est un nombre</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Le type en paramètre

Une fonction **générique** garde le type reçu :

```ts
function premier<T>(liste: T[]): T {
  return liste[0];
}
```

Ici `any` est refusé : il éteindrait la vérification.

<div class="jeu-quiz" data-id="tsq4" data-bonne="2" data-oui="Oui : T devient string." data-non="T prend le type des éléments.">
<p><strong>À toi :</strong> premier([&quot;a&quot;, &quot;b&quot;]) renvoie une valeur de type :</p>
<button type="button" data-choix="0">any</button>
<button type="button" data-choix="1">number</button>
<button type="button" data-choix="2">string</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

## 3. S'entraîner

Code dans la page. Sur ton ordinateur : `npm ci` une fois, puis `python verifier.py ts`.

### Exercice 1 : Annoter

Donne leur type aux paramètres et au résultat.

Avec la saisie

```
3
4
```

le résultat est

```
12
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```ts
function prixTotal(prix: number, quantite: number): number {
  return prix * quantite;
}
console.log(prixTotal(Number(input()), Number(input())));
```

</details>

### Exercice 2 : L'interface

Le compilateur signale deux erreurs : lis-les et corrige.

Avec la saisie

```
Dune
600
```

le résultat est

```
Dune : 601 pages avec la couverture
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```ts
interface Livre {
  titre: string;
  pages: number;
}
const livre: Livre = { titre: input(), pages: Number(input()) };
console.log(livre.titre + " : " + (livre.pages + 1) + " pages avec la couverture");
```

</details>

### Exercice 3 : Texte ou nombre

Un texte passe en majuscules, un nombre s'affiche avec deux décimales et ` €`.

Avec la saisie

```
thé
3
```

le résultat est

```
THÉ
3.00 €
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```ts
function formater(valeur: string | number): string {
  if (typeof valeur === "string") {
    return valeur.toUpperCase();
  }
  return valeur.toFixed(2) + " €";
}
console.log(formater(input()));
console.log(formater(Number(input())));
```

</details>

### Exercice 4 : La valeur absente

Affiche `inconnu` quand l'article n'existe pas.

Avec la saisie

```
écran
```

le résultat est

```
inconnu
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```ts
const stock = [
  { nom: "clavier", quantite: 4 },
  { nom: "souris", quantite: 0 },
];
const cherche = input();
const article = stock.find((a) => a.nom === cherche);
if (article === undefined) {
  console.log("inconnu");
} else {
  console.log(article.quantite);
}
```

</details>

### Exercice 5 : Générique

Rends `dernier` utilisable avec n'importe quel type de liste.

Avec la saisie

```
un deux
```

le résultat est

```
DEUX
4
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```ts
// dernier doit fonctionner avec une liste de textes comme de nombres
function dernier<T>(liste: T[]): T {
  return liste[liste.length - 1];
}
const mots = input().split(" ");
console.log(dernier(mots).toUpperCase());
console.log(dernier([1, 2, 3]) + 1);
```

</details>

## 4. Créer

Sur ton ordinateur, réécris en TypeScript ton projet JavaScript de la semaine 16 : `npm install typescript`, puis `npx tsc --strict fichier.ts`.

## 5. Se noter sur 20

| Critère | Points |
|---|---|
| Exercices réussis | 12 |
| Projet qui fonctionne sans erreur de type | 8 |

On valide à partir de 14.
