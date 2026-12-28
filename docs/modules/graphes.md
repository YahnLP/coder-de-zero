# Arbres et graphes (niveau avancé)

**Objectif.** Représenter des liens entre des données et les parcourir. À faire après le module [Structures et algorithmes de base](algo.md).

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### L'arbre : des branches, pas de boucle

Les dossiers de ton ordinateur, les balises d'une page web, un organigramme : tous sont des **arbres**.

<figure class="graphe diagramme">
<svg viewBox="0 0 270 160" role="img" aria-label="Un arbre : une racine, des enfants, des feuilles">
<path d="M150 35L80 65"/><path d="M150 35L220 65"/><path d="M80 95L45 125"/><path d="M80 95L115 125"/><rect x="120.0" y="5" width="60" height="30" rx="8"/><text x="150" y="25">racine</text><rect x="50.0" y="65" width="60" height="30" rx="8"/><text x="80" y="85">photos</text><rect x="190.0" y="65" width="60" height="30" rx="8"/><text x="220" y="85">notes</text><rect x="20.0" y="125" width="50" height="30" rx="8"/><text x="45" y="145">été</text><rect x="88.0" y="125" width="54" height="30" rx="8"/><text x="115" y="145">hiver</text>
</svg>
</figure>

- La **racine** est le point de départ.
- Chaque **nœud** peut avoir des **enfants**, et n'a qu'un seul parent.
- Une **feuille** n'a pas d'enfant.

```python
arbre = {"nom": "racine", "enfants": [
    {"nom": "photos", "enfants": []},
    {"nom": "notes", "enfants": []},
]}
```

Un enfant est lui-même un arbre : la **récursivité** vient donc naturellement.

<div class="jeu-quiz" data-id="graphesq1" data-bonne="0" data-oui="Oui : ce sont les nœuds sans enfant." data-non="Cherche les nœuds d'où ne part aucune branche vers le bas.">
<p><strong>À toi :</strong> dans le dessin, lesquelles sont toutes des feuilles ?</p>
<button type="button" data-choix="0"><code>été</code>, <code>hiver</code>, <code>notes</code></button>
<button type="button" data-choix="1"><code>photos</code> et <code>notes</code></button>
<button type="button" data-choix="2"><code>racine</code> seulement</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Parcourir en profondeur ou en largeur

Visiter tous les nœuds peut se faire dans deux ordres.

| Parcours | Principe | Outil |
|---|---|---|
| en **profondeur** | aller au bout d'une branche avant la suivante | récursivité ou pile |
| en **largeur** | visiter tout un niveau avant de descendre | file |

```python
def profondeur(noeud):
    print(noeud["nom"])
    for enfant in noeud["enfants"]:
        profondeur(enfant)
```

Sur le dessin précédent, la profondeur donne `racine, photos, été, hiver, notes`. La largeur donne `racine, photos, notes, été, hiver`.

La taille suit la même idée : **1 + la taille de chaque enfant**.

<div class="jeu-quiz" data-id="graphesq2" data-bonne="1" data-oui="Oui : il visite les niveaux dans l'ordre." data-non="La profondeur peut s'enfoncer loin avant de revenir.">
<p><strong>À toi :</strong> quel parcours trouve en premier le nœud le plus proche de la racine ?</p>
<button type="button" data-choix="0">en profondeur</button>
<button type="button" data-choix="1">en largeur</button>
<button type="button" data-choix="2">les deux, toujours</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### L'arbre binaire de recherche

Chaque nœud a au plus deux enfants, avec une règle : **plus petit à gauche, plus grand à droite**.

<figure class="graphe diagramme">
<svg viewBox="0 0 240 150" role="img" aria-label="Un arbre binaire de recherche contenant 8, 3, 10, 1 et 6">
<path d="M130 35L70 65"/><path d="M130 35L190 65"/><path d="M70 95L35 115"/><path d="M70 95L105 115"/><rect x="113.0" y="5" width="34" height="30" rx="8"/><text x="130" y="25">8</text><rect x="53.0" y="65" width="34" height="30" rx="8"/><text x="70" y="85">3</text><rect x="173.0" y="65" width="34" height="30" rx="8"/><text x="190" y="85">10</text><rect x="18.0" y="115" width="34" height="30" rx="8"/><text x="35" y="135">1</text><rect x="88.0" y="115" width="34" height="30" rx="8"/><text x="105" y="135">6</text>
</svg>
</figure>

Pour chercher 6 : plus petit que 8, à gauche ; plus grand que 3, à droite ; trouvé. C'est la dichotomie, sous forme d'arbre.

Lire **gauche, nœud, droite** (parcours *infixe*) donne les valeurs triées.

Attention : si l'on insère des valeurs déjà triées, l'arbre devient une longue ligne et perd son avantage. Les bases de données utilisent des arbres qui restent **équilibrés**.

<div class="jeu-quiz" data-id="graphesq3" data-bonne="0" data-oui="Oui : moins que 8, plus que 3, plus que 6." data-non="Pars de la racine et compare à chaque nœud.">
<p><strong>À toi :</strong> dans l'arbre dessiné, où va la valeur <code>7</code> ?</p>
<button type="button" data-choix="0">à droite de 6</button>
<button type="button" data-choix="1">à gauche de 10</button>
<button type="button" data-choix="2">à gauche de 1</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Le graphe : des points reliés

Un **graphe** est un ensemble de **sommets** reliés par des **arêtes** : villes et routes, personnes et amitiés, pages et liens. Contrairement à l'arbre, il peut contenir des **boucles**, et aucun sommet n'est la racine.

<figure class="graphe diagramme">
<svg viewBox="0 0 240 110" role="img" aria-label="Un graphe de cinq villes">
<path d="M35 55L95 20"/><path d="M35 55L95 90"/><path d="M95 20L155 55"/><path d="M95 90L155 55"/><path d="M155 55L210 55"/><rect x="18.0" y="40" width="34" height="30" rx="8"/><text x="35" y="60">A</text><rect x="78.0" y="5" width="34" height="30" rx="8"/><text x="95" y="25">B</text><rect x="78.0" y="75" width="34" height="30" rx="8"/><text x="95" y="95">C</text><rect x="138.0" y="40" width="34" height="30" rx="8"/><text x="155" y="60">D</text><rect x="193.0" y="40" width="34" height="30" rx="8"/><text x="210" y="60">E</text>
</svg>
</figure>

On le range le plus souvent dans un **dictionnaire** : pour chaque sommet, la liste de ses voisins.

```python
voisins = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"],
           "D": ["B", "C", "E"], "E": ["D"]}
```

Si les routes sont à sens unique, le graphe est **orienté** : on n'ajoute le voisin que dans un sens.

<div class="jeu-quiz" data-id="graphesq4" data-bonne="1" data-oui="Oui : B, C et E." data-non="Compte les arêtes qui touchent D.">
<p><strong>À toi :</strong> dans ce graphe, combien de voisins a <code>D</code> ?</p>
<button type="button" data-choix="0">deux</button>
<button type="button" data-choix="1">trois</button>
<button type="button" data-choix="2">quatre</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Ne pas tourner en rond

Parcourir un graphe ressemble à parcourir un arbre, avec un piège : les boucles. On garde l'**ensemble des sommets déjà vus**.

```python
vus = {"A"}
pile = ["A"]
while pile:
    x = pile.pop()
    for v in voisins[x]:
        if v not in vus:
            vus.add(v)
            pile.append(v)
```

À la fin, `vus` contient tout ce qu'on peut atteindre depuis `A`. S'il reste des sommets non vus, ils forment d'autres **groupes**.

<div class="jeu-quiz" data-id="graphesq5" data-bonne="0" data-oui="Oui : il repasse sans cesse par les mêmes sommets." data-non="Suis le chemin A, B, puis de nouveau A.">
<p><strong>À toi :</strong> que se passe-t-il sans l'ensemble <code>vus</code> dans un graphe avec une boucle ?</p>
<button type="button" data-choix="0">le programme peut ne jamais finir</button>
<button type="button" data-choix="1">le résultat est trié</button>
<button type="button" data-choix="2">rien ne change</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Le plus court chemin

Avec une **file**, le parcours visite d'abord les voisins directs, puis leurs voisins, et ainsi de suite. La première fois qu'on atteint un sommet, c'est donc par le moins d'arêtes possible.

Il suffit de noter **d'où l'on vient**, puis de remonter le chemin à la fin.

```python
venu_de = {depart: None}
file = deque([depart])
while file:
    x = file.popleft()
    for v in voisins[x]:
        if v not in venu_de:
            venu_de[v] = x
            file.append(v)
```

Si les routes ont des longueurs différentes, il faut l'algorithme de **Dijkstra**, qui reprend cette idée en choisissant toujours le sommet le plus proche.

<div class="jeu-quiz" data-id="graphesq6" data-bonne="1" data-oui="Oui : les sommets proches sont traités en premier." data-non="Il faut traiter les sommets dans l'ordre où on les découvre.">
<p><strong>À toi :</strong> quelle structure donne le chemin avec le moins d'arêtes ?</p>
<button type="button" data-choix="0">une pile</button>
<button type="button" data-choix="1">une file</button>
<button type="button" data-choix="2">un ensemble seul</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

### Erreurs fréquentes

| Ce que tu vois | Cause probable |
|---|---|
| `RecursionError` | pas de cas d'arrêt, ou un graphe à boucle traité comme un arbre |
| Le parcours ne finit pas | les sommets vus ne sont pas retenus |
| Un chemin trop long | une pile utilisée à la place d'une file |
| `KeyError` | un sommet sans entrée dans le dictionnaire des voisins |

## 3. S'entraîner

Sous chaque exercice, touche « Coder ici, dans la page ». Fais-les en Python, puis refais-en au moins deux en **JavaScript**.

### Exercice 1 : Taille et hauteur

Un arbre est donné en JSON sur une ligne : chaque nœud a un `nom` et une liste `enfants`. Affiche le nombre de nœuds, puis la hauteur : le nombre de niveaux (un nœud seul a une hauteur de 1).

Avec la saisie

```
{"nom":"racine","enfants":[{"nom":"photos","enfants":[{"nom":"été","enfants":[]},{"nom":"hiver","enfants":[]}]},{"nom":"notes","enfants":[]}]}
```

le programme affiche

```
5 3
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    import json


    def taille(noeud):
        return 1 + sum(taille(e) for e in noeud["enfants"])


    def hauteur(noeud):
        return 1 + max((hauteur(e) for e in noeud["enfants"]), default=0)


    arbre = json.loads(input())
    print(taille(arbre), hauteur(arbre))
    ```

### Exercice 2 : Parcours en profondeur

Un arbre est donné en JSON sur une ligne : chaque nœud a un `nom` et une liste `enfants`. Affiche chaque nom sur sa ligne, précédé de deux espaces par niveau sous la racine, un enfant et toute sa descendance avant le suivant.

Avec la saisie

```
{"nom":"racine","enfants":[{"nom":"photos","enfants":[{"nom":"été","enfants":[]},{"nom":"hiver","enfants":[]}]},{"nom":"notes","enfants":[]}]}
```

le programme affiche

```
racine
  photos
    été
    hiver
  notes
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    import json


    def afficher(noeud, niveau=0):
        print("  " * niveau + noeud["nom"])
        for enfant in noeud["enfants"]:
            afficher(enfant, niveau + 1)


    afficher(json.loads(input()))
    ```

### Exercice 3 : Parcours en largeur

Un arbre est donné en JSON sur une ligne : chaque nœud a un `nom` et une liste `enfants`. Affiche un niveau par ligne, de la racine vers le bas, les noms séparés par une espace. Utilise une file.

Avec la saisie

```
{"nom":"racine","enfants":[{"nom":"photos","enfants":[{"nom":"été","enfants":[]},{"nom":"hiver","enfants":[]}]},{"nom":"notes","enfants":[]}]}
```

le programme affiche

```
racine
photos notes
été hiver
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    import json

    niveau = [json.loads(input())]
    while niveau:
        print(*[n["nom"] for n in niveau])
        niveau = [e for n in niveau for e in n["enfants"]]
    ```

### Exercice 4 : Arbre binaire de recherche

Lis une ligne d'entiers et insère-les un par un dans un arbre binaire de recherche (les doublons sont ignorés). Affiche sur une ligne le parcours **préfixe** (le nœud, puis la gauche, puis la droite), sur la suivante le parcours **infixe** (la gauche, le nœud, la droite).

Avec la saisie

```
8 3 10 1 6 14
```

le programme affiche

```
8 3 1 6 10 14
1 3 6 8 10 14
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    def inserer(noeud, v):
        if noeud is None:
            return {"v": v, "g": None, "d": None}
        if v < noeud["v"]:
            noeud["g"] = inserer(noeud["g"], v)
        elif v > noeud["v"]:
            noeud["d"] = inserer(noeud["d"], v)
        return noeud


    def prefixe(n):
        return [] if n is None else [n["v"]] + prefixe(n["g"]) + prefixe(n["d"])


    def infixe(n):
        return [] if n is None else infixe(n["g"]) + [n["v"]] + infixe(n["d"])


    racine = None
    for v in [int(x) for x in input().split()]:
        racine = inserer(racine, v)
    print(*prefixe(racine))
    print(*infixe(racine))
    ```

### Exercice 5 : Construire le graphe

Lis des lignes `ville ville` (une route à double sens) jusqu'à `fin`. Affiche, pour chaque ville dans l'ordre alphabétique, `ville:` suivi de ses voisines triées, sans doublon.

Avec la saisie

```
A B
B D
A C
C D
D E
fin
```

le programme affiche

```
A: B C
B: A D
C: A D
D: B C E
E: D
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    voisins = {}
    ligne = input()
    while ligne != "fin":
        a, b = ligne.split()
        voisins.setdefault(a, set()).add(b)
        voisins.setdefault(b, set()).add(a)
        ligne = input()
    for ville in sorted(voisins):
        print(ville + ":", *sorted(voisins[ville]))
    ```

### Exercice 6 : Le plus court chemin

La première ligne donne `départ arrivée`, puis viennent les routes (à double sens) jusqu'à `fin`. Affiche un chemin qui traverse le moins de routes possible, ville par ville, ou `aucun`. S'il y en a plusieurs, explore les voisines par ordre alphabétique.

Avec la saisie

```
A E
A B
B D
A C
C D
D E
fin
```

le programme affiche

```
A B D E
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    from collections import deque

    depart, arrivee = input().split()
    voisins = {}
    ligne = input()
    while ligne != "fin":
        a, b = ligne.split()
        voisins.setdefault(a, set()).add(b)
        voisins.setdefault(b, set()).add(a)
        ligne = input()
    venu_de = {depart: None}
    file = deque([depart])
    while file:
        ville = file.popleft()
        for v in sorted(voisins.get(ville, ())):
            if v not in venu_de:
                venu_de[v] = ville
                file.append(v)
    if arrivee not in venu_de:
        print("aucun")
    else:
        chemin = []
        ville = arrivee
        while ville is not None:
            chemin.append(ville)
            ville = venu_de[ville]
        print(*reversed(chemin))
    ```

### Exercice 7 : Les groupes isolés

Lis des lignes jusqu'à `fin` : `a b` relie deux personnes, un nom seul désigne une personne sans lien. Affiche le nombre de groupes, puis chaque groupe (noms triés) sur une ligne, les groupes rangés par leur premier nom.

Avec la saisie

```
A B
C D
B E
F
fin
```

le programme affiche

```
3
A B E
C D
F
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    voisins = {}
    ligne = input()
    while ligne != "fin":
        noms = ligne.split()
        for n in noms:
            voisins.setdefault(n, set())
        if len(noms) == 2:
            voisins[noms[0]].add(noms[1])
            voisins[noms[1]].add(noms[0])
        ligne = input()
    vus = set()
    groupes = []
    for depart in sorted(voisins):
        if depart in vus:
            continue
        groupe, pile = [], [depart]
        vus.add(depart)
        while pile:
            x = pile.pop()
            groupe.append(x)
            for v in voisins[x]:
                if v not in vus:
                    vus.add(v)
                    pile.append(v)
        groupes.append(sorted(groupe))
    print(len(groupes))
    for g in groupes:
        print(*g)
    ```

## 4. Créer

Dessine le plan d'un lieu que tu connais sous forme de graphe, puis écris le programme qui indique l'itinéraire le plus court entre deux endroits. Ajoute un lieu inaccessible et vérifie la réponse.

## 5. Se noter sur 20

| Critère | Points |
|---|---|
| Exercices réussis au correcteur | 10 |
| Projet qui fonctionne, cas limites compris | 6 |
| Explication à voix haute, sans aide | 4 |

!!! abstract "À retenir pour tout langage"
    Un arbre se parcourt par récursivité ; un graphe demande en plus de retenir ce qu'on a vu.
