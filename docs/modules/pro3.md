# Répondre à un ticket

**Objectif.** Intervenir sur un code existant à partir d'une demande, sans casser le reste.

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### Le ticket

Dans une équipe, les demandes ne se font pas de mémoire : chacune est notée dans un **ticket**, une fiche qui décrit un bogue à corriger ou un besoin.

Ton travail commence **avant** de coder :

1. **Reproduire** : obtenir le bogue toi-même.
2. **Préciser** ce qui est attendu.
3. **Demander** ce qui manque, au lieu de supposer.

| Ticket vague | Ticket exploitable |
|---|---|
| « La recherche ne marche pas » | « Je tape "dune" : aucun résultat, alors que "Dune" existe » |

Le second donne la saisie, le résultat obtenu et le résultat attendu : la cause (les majuscules) se devine déjà.

Comme un médecin, on ne prescrit pas avant d'avoir compris le symptôme. Une bonne question fait gagner des heures.

<div class="jeu-quiz" data-id="pro3q1" data-bonne="1" data-oui="Oui : sans cas précis, on corrige au hasard." data-non="Il faut pouvoir reproduire.">
<p><strong>À toi :</strong> le ticket dit « la recherche ne marche pas ». Que fais-tu d&#x27;abord ?</p>
<button type="button" data-choix="0">Je réécris la recherche</button>
<button type="button" data-choix="1">Je demande ce qui a été saisi et ce qui était attendu</button>
<button type="button" data-choix="2">Je ferme le ticket</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Un petit changement

Tu interviens dans un programme que d'autres ont écrit et qui fonctionne en grande partie. La règle : **toucher le moins possible**.

La méthode :

1. lancer les tests existants : quel est l'état de départ ?
2. écrire un essai qui **montre le bogue** ;
3. corriger ;
4. vérifier que cet essai réussit ;
5. relancer **tous** les autres.

| Tentation | Risque |
|---|---|
| réécrire au passage | casser ce qui marchait |
| corriger trois sujets ensemble | relecture confuse, retour arrière difficile |

Un changement, un commit, un message qui cite le ticket.

Si tu repères un autre problème, **note-le** dans un nouveau ticket : il ne sera pas oublié, et ta correction reste claire.

<div class="jeu-quiz" data-id="pro3q2" data-bonne="1" data-oui="Oui : un changement, un sujet." data-non="La relecture doit rester simple.">
<p><strong>À toi :</strong> pendant ta correction, tu repères un autre problème. Que fais-tu ?</p>
<button type="button" data-choix="0">Je corrige tout d&#x27;un coup</button>
<button type="button" data-choix="1">Je le signale dans un autre ticket</button>
<button type="button" data-choix="2">Je l&#x27;ignore sans rien dire</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### L'équipe

Un développeur travaille rarement seul. Beaucoup d'équipes s'organisent selon **Scrum** :

| Mot | Sens |
|---|---|
| **sprint** | une période courte, souvent deux semaines, avec des objectifs |
| **point quotidien** | quelques minutes, debout, chaque jour |
| **démonstration** | à la fin, on montre ce qui fonctionne |
| **rétrospective** | on cherche comment mieux travailler |

Au point quotidien, trois choses :

- ce que j'ai fait ;
- ce que je vais faire ;
- ce qui me **bloque**.

Dire « je suis bloqué » n'est pas un aveu de faiblesse : c'est ce qui permet à quelqu'un de t'aider. Arrive avec des éléments : ce que tu voulais, ce que tu observes, ce que tu as essayé.

Une bonne habitude : chercher seul un temps raisonnable, puis demander.

<div class="jeu-quiz" data-id="pro3q3" data-bonne="1" data-oui="Oui : dire tôt, avec ce qui a été essayé." data-non="Un blocage caché coûte plus cher.">
<p><strong>À toi :</strong> tu es bloqué depuis deux heures. Au point quotidien, tu dis :</p>
<button type="button" data-choix="0">Tout va bien</button>
<button type="button" data-choix="1">Je bloque sur la connexion à la base, voici ce que j&#x27;ai essayé</button>
<button type="button" data-choix="2">Rien, pour ne pas paraître débutant</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

## 3. S'entraîner

Code directement dans la page, ou sur ton ordinateur puis `python verifier.py pro3`.

### Exercice 1 : Le total faux

`exercices/pro3/ex1.js`. Corrige le bogue du ticket.

Avec la saisie

```
[{"prix":3,"quantite":2},{"prix":5,"quantite":1}]
```

le programme affiche

```
11
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```javascript
// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

// Ticket 1 : « Le total de la commande ignore les quantités. »
const commande = JSON.parse(input());
let total = 0;
for (const ligne of commande) {
  total += ligne.prix * ligne.quantite;
}
console.log(total);
```

</details>

### Exercice 2 : La salle pleine

`exercices/pro3/ex2.js`. Au-delà de la capacité, affiche `complet` au lieu d'inscrire.

Avec la saisie

```
2
Ada Bo Cy
```

le programme affiche

```
Ada : inscrit
Bo : inscrit
Cy : complet
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```javascript
// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

// Ticket 2 : « Refuser une réservation quand la salle est pleine. »
const capacite = Number(input());
const inscrits = [];
for (const nom of input().split(" ")) {
  if (inscrits.length < capacite) {
    inscrits.push(nom);
    console.log(nom + " : inscrit");
  } else {
    console.log(nom + " : complet");
  }
}
```

</details>

### Exercice 3 : Sans effet de bord

`exercices/pro3/ex3.js`. La liste reçue doit rester dans son ordre.

Avec la saisie

```
2026-03-01 2026-01-15
```

le programme affiche

```
reçues : 2026-03-01 2026-01-15
triées : 2026-01-15 2026-03-01
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```javascript
// Lecture de la saisie : ne pas modifier ces trois lignes
const lignes = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
let position = 0;
const input = () => lignes[position++] ?? "";

// Ticket 3 : « Afficher aussi les dates triées, sans changer la liste d'origine. »
const dates = input().split(" ");
const triees = [...dates].sort();
console.log("reçues : " + dates.join(" "));
console.log("triées : " + triees.join(" "));
```

</details>

## 4. Créer

Écris trois tickets pour ton projet (un bogue, deux besoins), avec le résultat attendu. Traite-les un par un, avec un commit par ticket.

## 5. Se noter sur 20

| Critère | Points |
|---|---|
| Exercices réussis | 10 |
| Trois tickets clairs | 5 |
| Un commit par ticket | 5 |

On valide à partir de 14.
