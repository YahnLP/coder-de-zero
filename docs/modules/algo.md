# Structures et algorithmes de base

**Objectif.** Savoir ranger des données et les traiter : chercher, trier, empiler, mettre en file. Ces idées servent dans tous les langages. À faire après la semaine 10.

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### Ranger pour retrouver

Un programme manipule des ensembles de données : des notes, des clients, des messages. Deux questions reviennent dans tous les langages.

- **Comment les ranger ?** C'est la *structure de données*.
- **Comment les traiter ?** C'est l'*algorithme*.

<figure class="graphe diagramme">
<svg viewBox="0 0 360 77" role="img" aria-label="Le tableau. L&#x27;indice donne un accès direct à la case.">
<rect class="ombre" x="76" y="9" width="49" height="42" rx="9"/><rect class="b donnee" x="76" y="6" width="49" height="42" rx="9"/><text class="t sur-donnee" x="100.5" y="32">4</text><text class="petit mono" x="100.5" y="65">0</text><rect class="ombre" x="129" y="9" width="49" height="42" rx="9"/><rect class="b donnee" x="129" y="6" width="49" height="42" rx="9"/><text class="t sur-donnee" x="153.5" y="32">17</text><text class="petit mono" x="153.5" y="65">1</text><rect class="ombre" x="182" y="9" width="49" height="42" rx="9"/><rect class="b donnee" x="182" y="6" width="49" height="42" rx="9"/><text class="t sur-donnee" x="206.5" y="32">9</text><text class="petit mono" x="206.5" y="65">2</text><rect class="ombre" x="235" y="9" width="49" height="42" rx="9"/><rect class="b donnee" x="235" y="6" width="49" height="42" rx="9"/><text class="t sur-donnee" x="259.5" y="32">2</text><text class="petit mono" x="259.5" y="65">3</text>
</svg>
<figcaption><strong>Figure 1. Le tableau</strong> <span>L&#x27;indice donne un accès direct à la case.</span></figcaption>
</figure>

Un **tableau** (une `list` en Python) range les valeurs dans des cases numérotées à partir de **0**. Accéder à la case 2 est immédiat. Chercher *une valeur* demande de regarder les cases.

```python
notes = [4, 17, 9, 2]
print(notes[2])        # 9
print(17 in notes)     # True, après avoir regardé les cases une à une
```

Pour trouver le plus grand sans outil tout fait, on garde « le meilleur vu jusqu'ici » et on le remplace quand on trouve mieux.

<div class="jeu-quiz" data-id="algoq1" data-bonne="1" data-oui="Oui : la numérotation commence à 0." data-non="La première case porte le numéro 0.">
<p><strong>À toi :</strong> dans <code>[4, 17, 9, 2]</code>, que contient la case numéro 1 ?</p>
<button type="button" data-choix="0"><code>4</code></button>
<button type="button" data-choix="1"><code>17</code></button>
<button type="button" data-choix="2"><code>9</code></button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Chercher vite : la dichotomie

Dans un dictionnaire papier, tu n'ouvres pas la première page : tu ouvres au milieu, puis tu gardes la bonne moitié. C'est la **recherche dichotomique**. Elle exige des valeurs **triées**.

<figure class="graphe diagramme">
<svg viewBox="0 0 360 118" role="img" aria-label="La recherche dichotomique. Sur des valeurs triées, on écarte la moitié à chaque regard.">
<rect class="b exclu" x="6" y="20" width="46" height="42" rx="9"/><text class="t sur-exclu" x="29" y="46">2</text><text class="petit mono" x="29" y="79">0</text><rect class="b exclu" x="56" y="20" width="46" height="42" rx="9"/><text class="t sur-exclu" x="79" y="46">5</text><text class="petit mono" x="79" y="79">1</text><rect class="b exclu" x="106" y="20" width="46" height="42" rx="9"/><text class="t sur-exclu" x="129" y="46">8</text><text class="petit mono" x="129" y="79">2</text><rect class="ombre" x="156" y="23" width="46" height="42" rx="21"/><rect class="b question" x="156" y="20" width="46" height="42" rx="21"/><text class="t sur-question" x="179" y="46">12</text><text class="petit mono" x="179" y="79">3</text><rect class="ombre" x="206" y="23" width="46" height="42" rx="9"/><rect class="b donnee" x="206" y="20" width="46" height="42" rx="9"/><text class="t sur-donnee" x="229" y="46">16</text><text class="petit mono" x="229" y="79">4</text><rect class="ombre" x="256" y="23" width="46" height="42" rx="9"/><rect class="b sortie" x="256" y="20" width="46" height="42" rx="9"/><text class="t sur-sortie" x="279" y="46">23</text><text class="petit mono" x="279" y="79">5</text><rect class="ombre" x="306" y="23" width="46" height="42" rx="9"/><rect class="b donnee" x="306" y="20" width="46" height="42" rx="9"/><text class="t sur-donnee" x="329" y="46">38</text><text class="petit mono" x="329" y="79">6</text><text class="petit accent" x="181" y="13">milieu</text><text class="petit" x="81" y="13">écartées</text><text class="petit" x="280" y="13">moitié gardée</text><text class="petit" x="180" y="106" style="font-size:13.0px">on cherche 23 ; 12 est trop petit, on va à droite</text>
</svg>
<figcaption><strong>Figure 2. La recherche dichotomique</strong> <span>Sur des valeurs triées, on écarte la moitié à chaque regard.</span></figcaption>
</figure>

On tient deux bornes, `bas` et `haut`.

```python
milieu = (bas + haut) // 2
if valeurs[milieu] < cible:
    bas = milieu + 1      # la cible est à droite
else:
    haut = milieu - 1     # la cible est à gauche
```

On s'arrête quand la valeur est trouvée, ou quand `bas` dépasse `haut`. Sur un million de valeurs, une vingtaine de regards suffisent, contre un million un par un.

#### Un second exemple, pas à pas

Douze valeurs triées, avec leur indice. Dans les tableaux, `mil.` est le milieu et `val.` la valeur regardée.

```
indice   0  1  2  3  4  5
valeur   3  7 11 15 18 24

indice   6  7  8  9 10 11
valeur  31 39 45 52 60 72
```

**La méthode**, à répéter tant que `bas` ne dépasse pas `haut` :

1. Calculer `milieu = (bas + haut) // 2` (la division entière coupe la virgule).
2. Regarder la valeur à cet indice.
3. Si c'est la cible, c'est **fini**.
4. Si elle est trop petite, `bas = milieu + 1`. Si elle est trop grande, `haut = milieu - 1`.

**On cherche 39.** Au départ, `bas = 0` et `haut = 11`.

<div class="trace" markdown="1">

| bas | haut | mil. | val. | suite |
|---|---|---|---|---|
| 0 | 11 | 5 | 24 | bas=6 |
| 6 | 11 | 8 | 45 | haut=7 |
| 6 | 7 | 6 | 31 | bas=7 |
| 7 | 7 | 7 | 39 | **trouvé** |

</div>

Quatre regards au lieu de huit en lisant une case après l'autre.

**On cherche 20, qui n'y est pas.**

<div class="trace" markdown="1">

| bas | haut | mil. | val. | suite |
|---|---|---|---|---|
| 0 | 11 | 5 | 24 | haut=4 |
| 0 | 4 | 2 | 11 | bas=3 |
| 3 | 4 | 3 | 15 | bas=4 |
| 4 | 4 | 4 | 18 | bas=5 |

</div>

Maintenant `bas` vaut 5 et `haut` vaut 4 : `bas` **dépasse** `haut`, il ne reste aucune case possible. La réponse est **absent**.

Refais l'un des deux tableaux sur papier, avec une autre cible (7, puis 70), avant de coder.

<div class="jeu-quiz" data-id="algoq2" data-bonne="0" data-oui="Oui : sans ordre, on ne sait pas quelle moitié garder." data-non="Comment saurais-tu de quel côté chercher ?">
<p><strong>À toi :</strong> que faut-il pour utiliser la dichotomie ?</p>
<button type="button" data-choix="0">des valeurs triées</button>
<button type="button" data-choix="1">des valeurs toutes différentes</button>
<button type="button" data-choix="2">moins de cent valeurs</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Trier par sélection

Comment ranger des cartes ? Première méthode : **chercher la plus petite**, la poser en premier, puis recommencer avec le reste.

Voici quatre cartes. À chaque **passage**, on prend la plus petite parmi celles qui ne sont pas encore triées, et on l'échange avec la première d'entre elles.

<figure class="graphe diagramme">
<svg viewBox="0 0 360 388" role="img" aria-label="Le tri par sélection. À chaque passage, la plus petite carte restante prend sa place.">
<text class="titre" x="98" y="14">départ</text><rect class="ombre" x="8" y="25" width="42" height="58" rx="6"/><rect x="8" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="41" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(19 47) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="56" y="25" width="42" height="58" rx="6"/><rect x="56" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="68" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(67 47) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="104" y="25" width="42" height="58" rx="6"/><rect x="104" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="116" y="41" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(115 47) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="152" y="25" width="42" height="58" rx="6"/><rect x="152" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="164" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(163 47) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><text class="petit" x="278" y="48">rien n&#x27;est</text><text class="petit" x="278" y="66">trié</text><text class="titre" x="98" y="104">passage 1</text><rect class="ombre" x="8" y="115" width="42" height="58" rx="6"/><rect x="8" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="3"/><text x="20" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(19 137) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="56" y="115" width="42" height="58" rx="6"/><rect x="56" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="68" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(67 137) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="104" y="115" width="42" height="58" rx="6"/><rect x="104" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="116" y="131" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(115 137) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="152" y="115" width="42" height="58" rx="6"/><rect x="152" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="3"/><text x="164" y="131" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(163 137) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><text class="petit" x="278" y="138">1 et 5</text><text class="petit" x="278" y="156">échangés</text><text class="titre" x="98" y="194">passage 2</text><rect class="ombre" x="8" y="205" width="42" height="58" rx="6"/><rect x="8" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="20" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(19 227) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="56" y="205" width="42" height="58" rx="6"/><rect x="56" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="68" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(67 227) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="104" y="205" width="42" height="58" rx="6"/><rect x="104" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="116" y="221" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(115 227) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="152" y="205" width="42" height="58" rx="6"/><rect x="152" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="164" y="221" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(163 227) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><text class="petit" x="278" y="228">2 est déjà</text><text class="petit" x="278" y="246">à sa place</text><text class="titre" x="98" y="284">passage 3</text><rect class="ombre" x="8" y="295" width="42" height="58" rx="6"/><rect x="8" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="20" y="311" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(19 317) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="56" y="295" width="42" height="58" rx="6"/><rect x="56" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="68" y="311" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(67 317) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="104" y="295" width="42" height="58" rx="6"/><rect x="104" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="3"/><text x="116" y="311" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(115 317) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="152" y="295" width="42" height="58" rx="6"/><rect x="152" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="3"/><text x="164" y="311" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(163 317) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><text class="petit" x="278" y="318">5 et 9</text><text class="petit" x="278" y="336">échangés</text><text class="petit accent" x="180" y="376">vert : trié ; orange : vient d&#x27;être échangé</text>
</svg>
<figcaption><strong>Figure 3. Le tri par sélection</strong> <span>À chaque passage, la plus petite carte restante prend sa place.</span></figcaption>
</figure>

Deux boucles : l'une avance la frontière de la partie triée, l'autre cherche le minimum à droite. En Python, échanger deux cases s'écrit `v[i], v[j] = v[j], v[i]`.

<div class="jeu-quiz" data-id="algoq3" data-bonne="1" data-oui="Oui : 1 et 3 échangent leurs places." data-non="Un seul échange par passage : le minimum avec la première case.">
<p><strong>À toi :</strong> après le premier passage sur <code>3 8 1 6</code>, quelle liste obtiens-tu ?</p>
<button type="button" data-choix="0"><code>1 3 6 8</code></button>
<button type="button" data-choix="1"><code>1 8 3 6</code></button>
<button type="button" data-choix="2"><code>3 1 8 6</code></button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Trier par insertion

Deuxième méthode, celle du joueur de cartes : la partie gauche est déjà rangée, et on **glisse** la carte suivante à sa place.

```text
5 | 2 9 1
2 5 | 9 1
2 5 9 | 1
1 2 5 9
```

Tant que la valeur de gauche est plus grande, on la décale d'une case vers la droite. Puis on dépose la carte dans le trou. Cette méthode est très rapide quand la liste est **presque déjà triée**.

<div class="jeu-quiz" data-id="algoq4" data-bonne="1" data-oui="Oui : 9 puis 5 se décalent." data-non="Seules les valeurs plus grandes que 4 bougent.">
<p><strong>À toi :</strong> avec la partie triée <code>2 5 9</code>, combien de valeurs faut-il décaler pour insérer <code>4</code> ?</p>
<button type="button" data-choix="0">une</button>
<button type="button" data-choix="1">deux</button>
<button type="button" data-choix="2">trois</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Diviser pour mieux trier : le tri fusion

Les deux tris précédents comparent beaucoup : avec 10 fois plus de valeurs, environ 100 fois plus de travail. Le **tri fusion** fait mieux :

1. coupe la liste en deux ;
2. trie chaque moitié (avec la même méthode : c'est **récursif**) ;
3. **fusionne** les deux moitiés triées en prenant toujours la plus petite des deux têtes.

```python
def trier(v):
    if len(v) <= 1:                  # cas d'arrêt
        return v
    milieu = len(v) // 2
    return fusion(trier(v[:milieu]), trier(v[milieu:]))
```

Tu écriras `fusion` à l'exercice 5. Dans la vraie vie, utilise le tri du langage (`sorted`, `.sort`) : il est bien écrit et rapide. Mais tu dois savoir ce qu'il fait.

<div class="jeu-quiz" data-id="algoq5" data-bonne="0" data-oui="Oui : une liste d'un élément est déjà triée." data-non="Sans lui, la fonction s'appellerait sans fin.">
<p><strong>À toi :</strong> à quoi sert le test <code>len(v) &lt;= 1</code> ?</p>
<button type="button" data-choix="0">à arrêter la récursivité</button>
<button type="button" data-choix="1">à accélérer l'affichage</button>
<button type="button" data-choix="2">à refuser les listes vides</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Trier selon un critère

On trie rarement de simples nombres : plutôt des joueurs, des livres, des commandes. On donne alors au tri une **clé**, la valeur à comparer.

```python
joueurs = [("Bob", 12), ("Ada", 30), ("Cyd", 12)]
joueurs.sort(key=lambda j: (-j[1], j[0]))
print(joueurs)   # [('Ada', 30), ('Bob', 12), ('Cyd', 12)]
```

La clé `(-points, nom)` veut dire : les points du plus grand au plus petit, puis le nom pour départager. En JavaScript, on donne une fonction de comparaison : `v.sort((a, b) => a - b)`. **Attention :** sans elle, JavaScript trie les nombres comme du texte, et `10` passe avant `9`.

<div class="jeu-quiz" data-id="algoq6" data-bonne="1" data-oui="Oui : le piège classique du tri en JavaScript." data-non="Sans fonction de comparaison, les valeurs sont comparées comme du texte.">
<p><strong>À toi :</strong> en JavaScript, que donne <code>[10, 9, 1].sort()</code> ?</p>
<button type="button" data-choix="0"><code>[1, 9, 10]</code></button>
<button type="button" data-choix="1"><code>[1, 10, 9]</code></button>
<button type="button" data-choix="2">une erreur</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### La pile : dernier arrivé, premier servi

Une **pile** est comme une pile d'assiettes : on ajoute et on retire **par le dessus**. Elle sert au bouton « Annuler », au retour du navigateur, aux appels de fonctions.

<figure class="graphe diagramme">
<svg viewBox="0 0 360 184" role="img" aria-label="La pile. Dernier arrivé, premier sorti, comme des assiettes.">
<path class="socle" d="M96 174L264 174"/><rect class="ombre" x="112" y="37" width="136" height="38" rx="19"/><rect class="b question" x="112" y="34" width="136" height="38" rx="19"/><text class="t sur-question" x="180" y="58">C</text><rect class="ombre" x="112" y="83" width="136" height="38" rx="9"/><rect class="b donnee" x="112" y="80" width="136" height="38" rx="9"/><text class="t sur-donnee" x="180" y="104">B</text><rect class="ombre" x="112" y="129" width="136" height="38" rx="9"/><rect class="b donnee" x="112" y="126" width="136" height="38" rx="9"/><text class="t sur-donnee" x="180" y="150">A</text><path class="f " d="M80 6L80 40L101.3 46.1"/><path class="pointe " d="M108 48L100.0 50.4L102.5 41.8Z"/><text class="petit accent" x="44" y="22">empiler</text><path class="f " d="M252 48L290 40L290.0 13.0"/><path class="pointe " d="M290 6L294.5 13.0L285.5 13.0Z"/><text class="petit accent" x="322" y="22">dépiler</text><text class="petit accent" x="314" y="56">le dernier</text><text class="petit accent" x="314" y="70">arrivé</text>
</svg>
<figcaption><strong>Figure 4. La pile</strong> <span>Dernier arrivé, premier sorti, comme des assiettes.</span></figcaption>
</figure>

```python
pile = []
pile.append("A")    # empiler
pile.append("B")
print(pile.pop())   # dépiler : B
```

<div class="jeu-quiz" data-id="algoq7" data-bonne="1" data-oui="Oui : 3 est sorti en premier, puis 2." data-non="Le dernier empilé sort le premier.">
<p><strong>À toi :</strong> qu'affiche le dernier <code>pop</code> ?</p>
<pre><code>p = []
p.append(1)
p.append(2)
p.append(3)
p.pop()
print(p.pop())</code></pre>
<button type="button" data-choix="0"><code>1</code></button>
<button type="button" data-choix="1"><code>2</code></button>
<button type="button" data-choix="2"><code>3</code></button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### La file : premier arrivé, premier servi

Une **file** est comme à la boulangerie : on entre d'un côté, on sort de l'autre. Elle sert aux impressions en attente, aux messages, aux demandes d'un serveur.

```python
from collections import deque

file = deque()
file.append("Ada")
file.append("Bob")
print(file.popleft())   # Ada
```

On pourrait utiliser une liste avec `pop(0)`, mais elle décale alors toutes les autres cases. `deque` retire en tête sans ce travail.

<div class="jeu-quiz" data-id="algoq8" data-bonne="0" data-oui="Oui : l'ordre d'arrivée est respecté." data-non="Pense à la boulangerie.">
<p><strong>À toi :</strong> qui est servi en premier dans une file ?</p>
<button type="button" data-choix="0">la personne arrivée en premier</button>
<button type="button" data-choix="1">la personne arrivée en dernier</button>
<button type="button" data-choix="2">la personne au nom le plus court</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Dictionnaire et ensemble, puis choisir

Un **dictionnaire** associe une clé à une valeur ; un **ensemble** garde des valeurs sans doublon. Tous deux retrouvent une clé presque immédiatement, sans tout parcourir.

| Ton besoin | Structure |
|---|---|
| garder l'ordre, accéder par numéro | tableau, liste |
| retrouver une information par son nom | dictionnaire |
| savoir si on a déjà vu une valeur | ensemble |
| revenir en arrière | pile |
| servir dans l'ordre d'arrivée | file |

Ces structures existent dans presque tous les langages, sous d'autres noms : `Array` et `Map` en JavaScript, `ArrayList` et `HashMap` en Java. C'est ce qui reste quand on change de langage.

<div class="jeu-quiz" data-id="algoq9" data-bonne="1" data-oui="Oui : la clé est le nom, la valeur le téléphone." data-non="Cherche la structure qui associe un nom à une information.">
<p><strong>À toi :</strong> tu veux retrouver le téléphone d'une personne à partir de son nom. Que choisis-tu ?</p>
<button type="button" data-choix="0">une pile</button>
<button type="button" data-choix="1">un dictionnaire</button>
<button type="button" data-choix="2">une file</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

### Erreurs fréquentes

| Ce que tu vois | Cause probable |
|---|---|
| `IndexError` | un indice sorti du tableau : le dernier vaut la longueur moins 1 |
| La dichotomie ne s'arrête jamais | `bas` ou `haut` n'avance pas : il faut `milieu + 1` ou `milieu - 1` |
| Le tri « oublie » une valeur | une case écrasée avant d'avoir gardé sa valeur |
| `pop` sur une pile vide | il faut tester `if pile:` avant |

## 3. S'entraîner

Sous chaque exercice, touche « Coder ici, dans la page ». Fais-les en Python, puis refais-en au moins trois en **JavaScript** : mêmes idées, autre écriture. Écris l'algorithme toi-même : les affichages demandés montrent ses étapes.

### Exercice 1 : Le maximum et sa place

Lis une ligne d'entiers. Affiche le plus grand et sa position (la première porte le numéro 1), **sans** `max` ni tri. Exemple de sortie : `17 2`.

Avec la saisie

```
4 17 9 17
```

le programme affiche

```
17 2
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    nombres = [int(x) for x in input().split()]
    meilleur = 0
    for i in range(1, len(nombres)):
        if nombres[i] > nombres[meilleur]:
            meilleur = i
    print(nombres[meilleur], meilleur + 1)
    ```

### Exercice 2 : Recherche dichotomique

La première ligne contient des entiers **triés**, la seconde la valeur cherchée. À chaque tour, regarde la case du milieu, à l'indice `(bas + haut) // 2` en comptant depuis 0, et affiche la valeur regardée. Termine par `trouvé` ou `absent`.

Avec la saisie

```
2 5 8 12 16 23 38
23
```

le programme affiche

```
12
23
trouvé
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    valeurs = [int(x) for x in input().split()]
    cible = int(input())
    bas, haut = 0, len(valeurs) - 1
    resultat = "absent"
    while bas <= haut:
        milieu = (bas + haut) // 2
        print(valeurs[milieu])
        if valeurs[milieu] == cible:
            resultat = "trouvé"
            break
        if valeurs[milieu] < cible:
            bas = milieu + 1
        else:
            haut = milieu - 1
    print(resultat)
    ```

### Exercice 3 : Trier par sélection

Lis une ligne d'au moins deux entiers et trie-les **par sélection**. Après chaque passage, affiche toute la liste. Il y a un passage de moins que de valeurs.

Avec la saisie

```
5 2 9 1
```

le programme affiche

```
1 2 9 5
1 2 9 5
1 2 5 9
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    v = [int(x) for x in input().split()]
    for i in range(len(v) - 1):
        petit = i
        for j in range(i + 1, len(v)):
            if v[j] < v[petit]:
                petit = j
        v[i], v[petit] = v[petit], v[i]
        print(*v)
    ```

### Exercice 4 : Trier par insertion

Lis une ligne d'au moins deux entiers et trie-les **par insertion** : prends chaque valeur à partir de la deuxième et glisse-la à sa place parmi celles de gauche. Affiche la liste après chaque valeur insérée.

Avec la saisie

```
5 2 9 1
```

le programme affiche

```
2 5 9 1
2 5 9 1
1 2 5 9
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    v = [int(x) for x in input().split()]
    for i in range(1, len(v)):
        valeur = v[i]
        j = i - 1
        while j >= 0 and v[j] > valeur:
            v[j + 1] = v[j]
            j -= 1
        v[j + 1] = valeur
        print(*v)
    ```

### Exercice 5 : Fusionner deux listes triées

Deux lignes d'entiers déjà triés. Affiche-les réunis, dans l'ordre, sur une ligne, en avançant dans les deux listes à la fois, sans retrier. C'est le cœur du **tri fusion**.

Avec la saisie

```
1 4 9
2 3 10
```

le programme affiche

```
1 2 3 4 9 10
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    a = [int(x) for x in input().split()]
    b = [int(x) for x in input().split()]
    resultat = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            resultat.append(a[i])
            i += 1
        else:
            resultat.append(b[j])
            j += 1
    resultat += a[i:] + b[j:]
    print(*resultat)
    ```

### Exercice 6 : Parenthèses équilibrées (pile)

Lis un texte. Affiche `correct` si chaque `(`, `[` et `{` est refermé par le bon signe et dans le bon ordre, sinon `incorrect`. Les autres caractères sont ignorés.

Avec la saisie

```
f(a[1]) {x}
```

le programme affiche

```
correct
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    texte = input()
    paires = {")": "(", "]": "[", "}": "{"}
    pile = []
    correct = True
    for c in texte:
        if c in "([{":
            pile.append(c)
        elif c in paires:
            if not pile or pile.pop() != paires[c]:
                correct = False
                break
    print("correct" if correct and not pile else "incorrect")
    ```

### Exercice 7 : La file d'attente

Lis des commandes jusqu'à `fin`. `arrive nom` ajoute une personne à la file, `servir` affiche le nom de la première arrivée et la retire, ou `personne` si la file est vide. À la fin, affiche combien de personnes attendent encore.

Avec la saisie

```
arrive Ada
arrive Bob
servir
arrive Cyd
servir
fin
```

le programme affiche

```
Ada
Bob
1
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    from collections import deque

    file = deque()
    ligne = input()
    while ligne != "fin":
        if ligne == "servir":
            print(file.popleft() if file else "personne")
        else:
            file.append(ligne.split()[1])
        ligne = input()
    print(len(file))
    ```

### Exercice 8 : Le classement

Lis des lignes `nom points` jusqu'à `fin`. Affiche le classement, du plus de points au moins de points ; à égalité, par ordre alphabétique. Format : `1. Ada 30`.

Avec la saisie

```
Bob 12
Ada 30
Cyd 12
fin
```

le programme affiche

```
1. Ada 30
2. Bob 12
3. Cyd 12
```

??? note "Corrigé en Python (après avoir essayé)"

    ```python
    joueurs = []
    ligne = input()
    while ligne != "fin":
        nom, points = ligne.split()
        joueurs.append((nom, int(points)))
        ligne = input()
    joueurs.sort(key=lambda j: (-j[1], j[0]))
    for rang, (nom, points) in enumerate(joueurs, start=1):
        print(f"{rang}. {nom} {points}")
    ```

## 4. Créer

Écris le **tri fusion** complet, avec ta fonction de l'exercice 5, puis mesure son temps et celui du tri par insertion sur 100, 1 000 et 10 000 valeurs au hasard. Explique l'écart à voix haute.

Pour aller plus loin : le module [Arbres et graphes](graphes.md).

## 5. Se noter sur 20

| Critère | Points |
|---|---|
| Exercices réussis au correcteur | 10 |
| Projet qui fonctionne, cas limites compris | 5 |
| [Charte du développeur](../charte.md) respectée | 3 |
| Explication à voix haute, sans aide | 2 |

!!! abstract "À retenir pour tout langage"
    Choisis d'abord la bonne structure : l'algorithme devient souvent simple.
