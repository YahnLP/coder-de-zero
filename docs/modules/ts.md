# TypeScript : des types qui préviennent les erreurs

**Objectif.** Écrire du JavaScript dont les erreurs sont signalées avant l'exécution.

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### Annoncer les types

En JavaScript, une erreur de type passe souvent inaperçue : `"3" * 2` donne 6, `"3" + 2` donne « 32 ». On la découvre tard, parfois chez l'utilisateur.

**TypeScript** est du JavaScript auquel on ajoute des **types**, vérifiés **avant** l'exécution, comme en Java.

```ts
function saluer(nom: string, fois: number): string {
  return ("Salut " + nom + " ").repeat(fois);
}
```

| Morceau | Sens |
|---|---|
| `nom: string` | `nom` doit être un texte |
| `fois: number` | `fois` doit être un nombre |
| `): string` | la fonction rend un texte |

`saluer("Ada", 2)` est accepté. `saluer(3, 2)` est refusé, avec un message qui désigne l'argument fautif.

TypeScript est ensuite traduit en JavaScript ordinaire. Souvent, il devine seul : `let age = 20;` est déjà compris comme un nombre.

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

Un formulaire précise quelles rubriques remplir, et lesquelles sont facultatives. Une **interface** fait de même pour un objet.

```ts
interface Eleve {
  nom: string;
  note?: number;
}

const ada: Eleve = { nom: "Ada", note: 15 };
const bob: Eleve = { nom: "Bob" };       // accepté : note est facultative
```

| Écriture | Sens |
|---|---|
| `nom: string` | obligatoire, un texte |
| `note?: number` | peut être absente |

TypeScript refuse alors :

- `{ note: 12 }` : il manque `nom` ;
- `ada.nmo` : cette rubrique n'existe pas (faute de frappe repérée) ;
- `{ nom: "Cy", note: "douze" }` : mauvais type.

L'éditeur peut aussi proposer les rubriques pendant que tu tapes.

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

Une valeur peut parfois être de deux sortes : un identifiant saisi en texte ou en nombre. La barre `|` veut dire « **ou** ».

```ts
function afficher(x: string | number): string {
  if (typeof x === "string") {
    return x.toUpperCase();      // ici, x est forcément un texte
  }
  return x.toFixed(2);           // ici, forcément un nombre
}
```

`typeof` demande le type de la valeur. Dans chaque branche, TypeScript sait ce qu'il reste comme possibilité.

Même principe quand une recherche peut échouer :

```ts
const trouve = [1, 2, 3].find((n) => n > 5);    // number | undefined
if (trouve !== undefined) {
  console.log(trouve + 1);
}
```

Sans le `if`, le programme est refusé. C'est une protection contre l'une des pannes les plus fréquentes : utiliser une valeur qui n'existe pas.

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

Comment écrire « rends le premier élément » pour des textes **et** des nombres, sans perdre l'information sur le type ?

Une fonction **générique** reçoit le type comme un paramètre, noté `<T>` :

```ts
function premier<T>(liste: T[]): T {
  return liste[0];
}

const a = premier(["x", "y"]);    // T = string, a est un texte
const b = premier([4, 5]);        // T = number, b est un nombre
```

`T[]` se lit « un tableau de `T` ». La fonction promet de rendre un élément **du même type**.

C'est une boîte sur mesure : tu choisis ce qu'on y met, et tu récupères la même chose.

**Et `any` ?** Ce type accepte tout et ne vérifie plus rien. C'est débrancher l'alarme pour ne plus l'entendre : les exercices le refusent.

<div class="jeu-quiz" data-id="tsq4" data-bonne="2" data-oui="Oui : T devient string." data-non="T prend le type des éléments.">
<p><strong>À toi :</strong> premier([&quot;a&quot;, &quot;b&quot;]) renvoie une valeur de type :</p>
<button type="button" data-choix="0">any</button>
<button type="button" data-choix="1">number</button>
<button type="button" data-choix="2">string</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Les autres types utiles

```typescript
const majeur: boolean = true;
type Statut = "libre" | "prete";            // seules ces deux valeurs
type Livre = { readonly id: number; titre: string; statut: Statut };

const livre: Livre = { id: 1, titre: "Dune", statut: "libre" };

function chercher(titre: string): Livre | null {
  return titre === livre.titre ? livre : null;
}

const trouve = chercher("Emma");
console.log(majeur, trouve === null ? "absent" : trouve.titre);   // true absent
```

- `type` donne un **nom** à un type.
- `readonly` interdit de modifier la propriété.
- `Livre | null` oblige à traiter l'absence avant de lire `titre`.

TypeScript est **compilé** : il vérifie les types, puis produit du JavaScript. Les types disparaissent à l'exécution.

<div class="jeu-quiz" data-id="tsq5" data-bonne="1" data-oui="Oui : id est en lecture seule." data-non="Relis le mot devant id.">
<p><strong>À toi :</strong> que se passe-t-il avec <code>livre.id = 2</code> ?</p>
<button type="button" data-choix="0">la valeur change</button>
<button type="button" data-choix="1">TypeScript signale une erreur</button>
<button type="button" data-choix="2">le livre est supprimé</button>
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

### Exercice 6 : Trouvé ou absent

Écris `position(noms: string[], cherche: string): number | null`. La première ligne donne des noms, la seconde le nom cherché. Affiche sa position (à partir de 0) ou `absent`.

Avec la saisie

```
Ada Bob Cyd
Bob
```

le programme affiche

```
1
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```typescript
function position(noms: string[], cherche: string): number | null {
  const i = noms.indexOf(cherche);
  return i === -1 ? null : i;
}

const noms: string[] = input().split(" ");
const resultat = position(noms, input());
console.log(resultat === null ? "absent" : resultat);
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
