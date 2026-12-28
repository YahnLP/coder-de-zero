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
<svg viewBox="0 0 360 394" role="img" aria-label="Le tri par sélection. À chaque passage, la plus petite carte restante prend sa place.">
<text class="titre" x="98" y="14">départ</text><rect class="ombre" x="8" y="25" width="42" height="58" rx="6"/><rect x="8" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="41" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(19 47) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="54" y="25" width="42" height="58" rx="6"/><rect x="54" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(65 47) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="25" width="42" height="58" rx="6"/><rect x="100" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="112" y="41" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(111 47) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="146" y="25" width="42" height="58" rx="6"/><rect x="146" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="158" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(157 47) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><text class="petit" x="296" y="48">rien n&#x27;est</text><text class="petit" x="296" y="66">trié</text><text class="titre" x="98" y="104">passage 1</text><rect class="ombre" x="8" y="115" width="42" height="58" rx="6"/><rect x="8" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="3"/><text x="20" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(19 137) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="54" y="115" width="42" height="58" rx="6"/><rect x="54" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(65 137) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="115" width="42" height="58" rx="6"/><rect x="100" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="112" y="131" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(111 137) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="146" y="115" width="42" height="58" rx="6"/><rect x="146" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="3"/><text x="158" y="131" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(157 137) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><text class="petit" x="296" y="138">1 et 5</text><text class="petit" x="296" y="156">échangés</text><text class="titre" x="98" y="194">passage 2</text><rect class="ombre" x="8" y="205" width="42" height="58" rx="6"/><rect x="8" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="20" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(19 227) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="54" y="205" width="42" height="58" rx="6"/><rect x="54" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="66" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(65 227) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="205" width="42" height="58" rx="6"/><rect x="100" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="112" y="221" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(111 227) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="146" y="205" width="42" height="58" rx="6"/><rect x="146" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="158" y="221" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(157 227) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><text class="petit" x="296" y="228">2 est déjà</text><text class="petit" x="296" y="246">à sa place</text><text class="titre" x="98" y="284">passage 3</text><rect class="ombre" x="8" y="295" width="42" height="58" rx="6"/><rect x="8" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="20" y="311" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(19 317) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="54" y="295" width="42" height="58" rx="6"/><rect x="54" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="66" y="311" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(65 317) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="295" width="42" height="58" rx="6"/><rect x="100" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="3"/><text x="112" y="311" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(111 317) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="146" y="295" width="42" height="58" rx="6"/><rect x="146" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="3"/><text x="158" y="311" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(157 317) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><text class="petit" x="296" y="318">5 et 9</text><text class="petit" x="296" y="336">échangés</text><text class="petit accent" x="180" y="382">vert : trié ; orange : vient d&#x27;être échangé</text>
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

Avec les mêmes cartes :

<figure class="graphe diagramme">
<svg viewBox="0 0 360 394" role="img" aria-label="Le tri par insertion. Chaque carte est glissée à sa place dans la partie déjà rangée.">
<text class="titre" x="98" y="14">départ</text><rect class="ombre" x="8" y="25" width="42" height="58" rx="6"/><rect x="8" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="20" y="41" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(19 47) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="66" y="25" width="42" height="58" rx="6"/><rect x="66" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="78" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(77 47) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="112" y="25" width="42" height="58" rx="6"/><rect x="112" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="124" y="41" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(123 47) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="158" y="25" width="42" height="58" rx="6"/><rect x="158" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="170" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(169 47) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><text class="petit" x="296" y="48">5 seul est</text><text class="petit" x="296" y="66">rangé</text><text class="titre" x="98" y="104">on glisse 2</text><rect class="ombre" x="8" y="115" width="42" height="58" rx="6"/><rect x="8" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="3"/><text x="20" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(19 137) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="54" y="115" width="42" height="58" rx="6"/><rect x="54" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="66" y="131" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(65 137) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="112" y="115" width="42" height="58" rx="6"/><rect x="112" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="124" y="131" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(123 137) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="158" y="115" width="42" height="58" rx="6"/><rect x="158" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="170" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(169 137) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><text class="petit" x="296" y="138">2 passe</text><text class="petit" x="296" y="156">avant 5</text><text class="titre" x="98" y="194">on glisse 9</text><rect class="ombre" x="8" y="205" width="42" height="58" rx="6"/><rect x="8" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="20" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(19 227) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="54" y="205" width="42" height="58" rx="6"/><rect x="54" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="66" y="221" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(65 227) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="100" y="205" width="42" height="58" rx="6"/><rect x="100" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="3"/><text x="112" y="221" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(111 227) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="158" y="205" width="42" height="58" rx="6"/><rect x="158" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="170" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(169 227) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><text class="petit" x="296" y="228">9 reste</text><text class="petit" x="296" y="246">en place</text><text class="titre" x="98" y="284">on glisse 1</text><rect class="ombre" x="8" y="295" width="42" height="58" rx="6"/><rect x="8" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="3"/><text x="20" y="311" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(19 317) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="54" y="295" width="42" height="58" rx="6"/><rect x="54" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="66" y="311" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(65 317) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="295" width="42" height="58" rx="6"/><rect x="100" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="112" y="311" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(111 317) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="146" y="295" width="42" height="58" rx="6"/><rect x="146" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="158" y="311" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(157 317) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><text class="petit" x="296" y="318">1 passe</text><text class="petit" x="296" y="336">en tête</text><text class="petit accent" x="180" y="382">vert : rangé ; orange : carte glissée</text>
</svg>
<figcaption><strong>Figure 4. Le tri par insertion</strong> <span>Chaque carte est glissée à sa place dans la partie déjà rangée.</span></figcaption>
</figure>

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

### Trier par bulles

Troisième méthode : on compare **deux cartes voisines** et on les échange si elles sont dans le mauvais ordre. À la fin d'un passage, la plus grande est arrivée au bout, comme une bulle qui remonte.

<figure class="graphe diagramme">
<svg viewBox="0 0 360 394" role="img" aria-label="Le tri à bulles. Des échanges entre voisines font remonter les plus grandes.">
<text class="titre" x="98" y="14">départ</text><rect class="ombre" x="8" y="25" width="42" height="58" rx="6"/><rect x="8" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="41" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(19 47) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="54" y="25" width="42" height="58" rx="6"/><rect x="54" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(65 47) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="25" width="42" height="58" rx="6"/><rect x="100" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="112" y="41" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(111 47) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="146" y="25" width="42" height="58" rx="6"/><rect x="146" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="158" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(157 47) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><text class="petit" x="296" y="48">on compare</text><text class="petit" x="296" y="66">les voisines</text><text class="titre" x="98" y="104">passage 1</text><rect class="ombre" x="8" y="115" width="42" height="58" rx="6"/><rect x="8" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(19 137) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="54" y="115" width="42" height="58" rx="6"/><rect x="54" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="131" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(65 137) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="100" y="115" width="42" height="58" rx="6"/><rect x="100" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="112" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(111 137) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="146" y="115" width="42" height="58" rx="6"/><rect x="146" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="158" y="131" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(157 137) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><text class="petit" x="296" y="138">9 est arrivé</text><text class="petit" x="296" y="156">au bout</text><text class="titre" x="98" y="194">passage 2</text><rect class="ombre" x="8" y="205" width="42" height="58" rx="6"/><rect x="8" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(19 227) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="54" y="205" width="42" height="58" rx="6"/><rect x="54" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(65 227) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="100" y="205" width="42" height="58" rx="6"/><rect x="100" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="112" y="221" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(111 227) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="146" y="205" width="42" height="58" rx="6"/><rect x="146" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="158" y="221" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(157 227) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><text class="petit" x="296" y="228">5 est à</text><text class="petit" x="296" y="246">sa place</text><text class="titre" x="98" y="284">passage 3</text><rect class="ombre" x="8" y="295" width="42" height="58" rx="6"/><rect x="8" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="20" y="311" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(19 317) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="54" y="295" width="42" height="58" rx="6"/><rect x="54" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="66" y="311" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(65 317) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="295" width="42" height="58" rx="6"/><rect x="100" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="112" y="311" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(111 317) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="146" y="295" width="42" height="58" rx="6"/><rect x="146" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="158" y="311" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(157 317) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><text class="petit" x="296" y="318">tout est</text><text class="petit" x="296" y="336">trié</text><text class="petit accent" x="180" y="382">vert : place définitive</text>
</svg>
<figcaption><strong>Figure 5. Le tri à bulles</strong> <span>Des échanges entre voisines font remonter les plus grandes.</span></figcaption>
</figure>

```python
def trier_bulles(v):
    for fin in range(len(v) - 1, 0, -1):
        for i in range(fin):
            if v[i] > v[i + 1]:
                v[i], v[i + 1] = v[i + 1], v[i]
```

Simple à comprendre, mais lent : on l'étudie, on ne l'utilise presque jamais.

<div class="jeu-quiz" data-id="algoq10" data-bonne="1" data-oui="Oui : le 4 a voyagé jusqu&#x27;au bout." data-non="Compare les voisines de gauche à droite, une seule fois.">
<p><strong>À toi :</strong> après le premier passage sur <code>4 3 2 1</code>, qu'obtiens-tu ?</p>
<button type="button" data-choix="0"><code>1 2 3 4</code></button>
<button type="button" data-choix="1"><code>3 2 1 4</code></button>
<button type="button" data-choix="2"><code>3 4 2 1</code></button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Diviser pour mieux trier : le tri fusion

Les trois tris précédents comparent beaucoup : avec 10 fois plus de valeurs, environ 100 fois plus de travail. Le **tri fusion** fait mieux :

1. coupe la liste en deux ;
2. trie chaque moitié (avec la même méthode : c'est **récursif**) ;
3. **fusionne** les deux moitiés triées en prenant toujours la plus petite des deux têtes.

<figure class="graphe diagramme">
<svg viewBox="0 0 360 484" role="img" aria-label="Le tri fusion. On coupe jusqu&#x27;aux cartes seules, puis on fusionne dans l&#x27;ordre.">
<text class="titre" x="98" y="14">départ</text><rect class="ombre" x="8" y="25" width="42" height="58" rx="6"/><rect x="8" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="41" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(19 47) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="54" y="25" width="42" height="58" rx="6"/><rect x="54" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(65 47) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="25" width="42" height="58" rx="6"/><rect x="100" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="112" y="41" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(111 47) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="146" y="25" width="42" height="58" rx="6"/><rect x="146" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="158" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(157 47) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><text class="petit" x="296" y="48"></text><text class="titre" x="98" y="104">on coupe</text><rect class="ombre" x="8" y="115" width="42" height="58" rx="6"/><rect x="8" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="131" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(19 137) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="54" y="115" width="42" height="58" rx="6"/><rect x="54" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(65 137) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="112" y="115" width="42" height="58" rx="6"/><rect x="112" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="124" y="131" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(123 137) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="158" y="115" width="42" height="58" rx="6"/><rect x="158" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="170" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(169 137) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><text class="petit" x="296" y="138">deux</text><text class="petit" x="296" y="156">moitiés</text><text class="titre" x="98" y="194">on coupe encore</text><rect class="ombre" x="8" y="205" width="42" height="58" rx="6"/><rect x="8" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="221" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(19 227) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="66" y="205" width="42" height="58" rx="6"/><rect x="66" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="78" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(77 227) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="124" y="205" width="42" height="58" rx="6"/><rect x="124" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="136" y="221" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(135 227) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="182" y="205" width="42" height="58" rx="6"/><rect x="182" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="194" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(193 227) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><text class="petit" x="296" y="228">cartes</text><text class="petit" x="296" y="246">seules</text><text class="titre" x="98" y="284">on fusionne</text><rect class="ombre" x="8" y="295" width="42" height="58" rx="6"/><rect x="8" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="311" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(19 317) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="54" y="295" width="42" height="58" rx="6"/><rect x="54" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="311" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(65 317) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="112" y="295" width="42" height="58" rx="6"/><rect x="112" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="124" y="311" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(123 317) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="158" y="295" width="42" height="58" rx="6"/><rect x="158" y="292" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="170" y="311" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(169 317) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><text class="petit" x="296" y="318">paires</text><text class="petit" x="296" y="336">triées</text><text class="titre" x="98" y="374">on fusionne</text><rect class="ombre" x="8" y="385" width="42" height="58" rx="6"/><rect x="8" y="382" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="20" y="401" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(19 407) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="54" y="385" width="42" height="58" rx="6"/><rect x="54" y="382" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="66" y="401" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(65 407) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="385" width="42" height="58" rx="6"/><rect x="100" y="382" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="112" y="401" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(111 407) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="146" y="385" width="42" height="58" rx="6"/><rect x="146" y="382" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="158" y="401" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(157 407) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><text class="petit" x="296" y="408">tout est</text><text class="petit" x="296" y="426">trié</text><text class="petit accent" x="180" y="472">couper, puis réunir dans l&#x27;ordre</text>
</svg>
<figcaption><strong>Figure 6. Le tri fusion</strong> <span>On coupe jusqu&#x27;aux cartes seules, puis on fusionne dans l&#x27;ordre.</span></figcaption>
</figure>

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

### Le tri rapide : choisir un pivot

On choisit une carte, le **pivot**. On met à sa gauche les plus petites, à sa droite les autres. Le pivot est alors à sa place définitive. On recommence dans chaque paquet.

<figure class="graphe diagramme">
<svg viewBox="0 0 360 304" role="img" aria-label="Le tri rapide. Le pivot sépare les petites cartes des grandes.">
<text class="titre" x="98" y="14">départ</text><rect class="ombre" x="8" y="25" width="42" height="58" rx="6"/><rect x="8" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="3"/><text x="20" y="41" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(19 47) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="54" y="25" width="42" height="58" rx="6"/><rect x="54" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(65 47) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="25" width="42" height="58" rx="6"/><rect x="100" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="112" y="41" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(111 47) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><rect class="ombre" x="146" y="25" width="42" height="58" rx="6"/><rect x="146" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="158" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(157 47) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><text class="petit" x="296" y="48">pivot : 5</text><text class="titre" x="98" y="104">on répartit</text><rect class="ombre" x="8" y="115" width="42" height="58" rx="6"/><rect x="8" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(19 137) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="54" y="115" width="42" height="58" rx="6"/><rect x="54" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(65 137) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="112" y="115" width="42" height="58" rx="6"/><rect x="112" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="124" y="131" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(123 137) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="170" y="115" width="42" height="58" rx="6"/><rect x="170" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="182" y="131" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(181 137) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><text class="petit" x="296" y="138">petits, 5,</text><text class="petit" x="296" y="156">grands</text><text class="titre" x="98" y="194">pivot : 2</text><rect class="ombre" x="8" y="205" width="42" height="58" rx="6"/><rect x="8" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="20" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">1</text><path transform="translate(19 227) scale(1.15)" fill="#1e1b2e" d="M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z"/><rect class="ombre" x="66" y="205" width="42" height="58" rx="6"/><rect x="66" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="78" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(77 227) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="124" y="205" width="42" height="58" rx="6"/><rect x="124" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="136" y="221" style="fill:#be123c;font-size:17px;font-weight:700">5</text><path transform="translate(135 227) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="182" y="205" width="42" height="58" rx="6"/><rect x="182" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="3"/><text x="194" y="221" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(193 227) scale(1.15)" fill="#be123c" d="M12 2L20 12L12 22L4 12Z"/><text class="petit" x="296" y="228">tout est</text><text class="petit" x="296" y="246">trié</text><text class="petit accent" x="180" y="292">orange : pivot ; vert : place définitive</text>
</svg>
<figcaption><strong>Figure 7. Le tri rapide</strong> <span>Le pivot sépare les petites cartes des grandes.</span></figcaption>
</figure>

```python
def trier_rapide(v):
    if len(v) <= 1:
        return v
    pivot, reste = v[0], v[1:]
    petits = [x for x in reste if x < pivot]
    grands = [x for x in reste if x >= pivot]
    return trier_rapide(petits) + [pivot] + trier_rapide(grands)
```

Comme le tri fusion, il est **récursif** et rapide en général. Il devient lent si le pivot est toujours la plus petite ou la plus grande valeur.

<div class="jeu-quiz" data-id="algoq11" data-bonne="0" data-oui="Oui : les valeurs plus petites que 5." data-non="À gauche vont les plus petites que le pivot.">
<p><strong>À toi :</strong> avec le pivot <code>5</code> dans <code>5 8 3 9 1</code>, quelles valeurs vont à sa gauche ?</p>
<button type="button" data-choix="0"><code>3</code> et <code>1</code></button>
<button type="button" data-choix="1"><code>8</code> et <code>9</code></button>
<button type="button" data-choix="2"><code>3</code> seulement</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Trier selon un critère

On trie rarement de simples nombres : plutôt des joueurs, des livres, des commandes. On donne alors au tri une **clé**, la valeur à comparer.

Avec des cartes, on peut trier d'abord par **enseigne**, puis par valeur :

<figure class="graphe diagramme">
<svg viewBox="0 0 360 304" role="img" aria-label="Trier avec une clé. Les mêmes cartes, deux ordres différents.">
<text class="titre" x="98" y="14">départ</text><rect class="ombre" x="8" y="25" width="42" height="58" rx="6"/><rect x="8" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="41" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(19 47) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="54" y="25" width="42" height="58" rx="6"/><rect x="54" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">5</text><path transform="translate(65 47) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="25" width="42" height="58" rx="6"/><rect x="100" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="112" y="41" style="fill:#be123c;font-size:17px;font-weight:700">1</text><path transform="translate(111 47) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="146" y="25" width="42" height="58" rx="6"/><rect x="146" y="22" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="158" y="41" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(157 47) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><text class="petit" x="296" y="48">en désordre</text><text class="titre" x="98" y="104">par valeur</text><rect class="ombre" x="8" y="115" width="42" height="58" rx="6"/><rect x="8" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="131" style="fill:#be123c;font-size:17px;font-weight:700">1</text><path transform="translate(19 137) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="54" y="115" width="42" height="58" rx="6"/><rect x="54" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(65 137) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="115" width="42" height="58" rx="6"/><rect x="100" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="112" y="131" style="fill:#1e1b2e;font-size:17px;font-weight:700">5</text><path transform="translate(111 137) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="146" y="115" width="42" height="58" rx="6"/><rect x="146" y="112" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="158" y="131" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(157 137) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><text class="petit" x="296" y="138">clé :</text><text class="petit" x="296" y="156">valeur</text><text class="titre" x="98" y="194">par enseigne</text><rect class="ombre" x="8" y="205" width="42" height="58" rx="6"/><rect x="8" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="20" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">2</text><path transform="translate(19 227) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="54" y="205" width="42" height="58" rx="6"/><rect x="54" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="66" y="221" style="fill:#1e1b2e;font-size:17px;font-weight:700">5</text><path transform="translate(65 227) scale(1.15)" fill="#1e1b2e" d="M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z"/><rect class="ombre" x="100" y="205" width="42" height="58" rx="6"/><rect x="100" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="112" y="221" style="fill:#be123c;font-size:17px;font-weight:700">1</text><path transform="translate(111 227) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><rect class="ombre" x="146" y="205" width="42" height="58" rx="6"/><rect x="146" y="202" width="42" height="58" rx="6" fill="#ffffff" stroke="#8b8798" stroke-width="1.2"/><text x="158" y="221" style="fill:#be123c;font-size:17px;font-weight:700">9</text><path transform="translate(157 227) scale(1.15)" fill="#be123c" d="M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z"/><text class="petit" x="296" y="228">clé :</text><text class="petit" x="296" y="246">enseigne,</text><text class="petit" x="296" y="264">valeur</text><text class="petit accent" x="180" y="292">la clé décide de l&#x27;ordre</text>
</svg>
<figcaption><strong>Figure 8. Trier avec une clé</strong> <span>Les mêmes cartes, deux ordres différents.</span></figcaption>
</figure>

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

### La liste chaînée : des maillons

Dans un tableau, les valeurs sont **côte à côte**. Dans une **liste chaînée**, chaque valeur est rangée dans un **maillon** qui sait seulement **où est le suivant**. C'est un jeu de piste : chaque indice mène au prochain.

<figure class="graphe diagramme">
<svg viewBox="0 0 360 69" role="img" aria-label="La liste chaînée. Chaque maillon garde une valeur et le lien vers le suivant.">
<rect class="ombre" x="4" y="9" width="71.5" height="52" rx="9"/><rect class="b donnee" x="4" y="6" width="71.5" height="52" rx="9"/><text class="t sur-donnee" x="39.75" y="30">12</text><text class="petit sur-donnee" x="39.75" y="50">tête</text><path class="f " d="M77.5 32L88.5 32.0"/><path class="pointe " d="M95.5 32L88.5 36.5L88.5 27.5Z"/><rect class="ombre" x="97.5" y="9" width="71.5" height="52" rx="9"/><rect class="b donnee" x="97.5" y="6" width="71.5" height="52" rx="9"/><text class="t sur-donnee" x="133.25" y="37">7</text><path class="f " d="M171 32L182.0 32.0"/><path class="pointe " d="M189 32L182.0 36.5L182.0 27.5Z"/><rect class="ombre" x="191" y="9" width="71.5" height="52" rx="9"/><rect class="b donnee" x="191" y="6" width="71.5" height="52" rx="9"/><text class="t sur-donnee" x="226.75" y="37">30</text><path class="f " d="M264.5 32L275.5 32.0"/><path class="pointe " d="M282.5 32L275.5 36.5L275.5 27.5Z"/><rect class="ombre" x="284.5" y="9" width="71.5" height="52" rx="9"/><rect class="b neutre" x="284.5" y="6" width="71.5" height="52" rx="9"/><text class="t sur-neutre" x="320.25" y="30">None</text><text class="petit sur-neutre" x="320.25" y="50">fin</text>
</svg>
<figcaption><strong>Figure 9. La liste chaînée</strong> <span>Chaque maillon garde une valeur et le lien vers le suivant.</span></figcaption>
</figure>

Un maillon est un petit objet (les classes sont vues en [semaine 8 bis](objets.md)) :

```python
class Maillon:
    def __init__(self, valeur, suivant=None):
        self.valeur = valeur
        self.suivant = suivant     # le maillon d'après, ou None à la fin

# On construit 12 -> 7 -> 30
tete = Maillon(12, Maillon(7, Maillon(30)))

courant = tete                     # on part du premier
while courant is not None:         # tant qu'il reste un maillon
    print(courant.valeur)
    courant = courant.suivant      # on avance d'un cran
```

`tete` désigne le premier maillon : c'est la seule porte d'entrée. `None` veut dire « rien » : il marque la fin. Pour atteindre la troisième valeur, il faut passer par les deux premières.

<div class="jeu-quiz" data-id="algoq12" data-bonne="1" data-oui="Oui : on suit les liens un par un." data-non="Il n'y a pas de numéro de case.">
<p><strong>À toi :</strong> pour lire le 5e élément d'une liste chaînée, il faut :</p>
<button type="button" data-choix="0">aller directement à la case 4</button>
<button type="button" data-choix="1">suivre les liens depuis la tête</button>
<button type="button" data-choix="2">trier la liste</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Ajouter et retirer sans décaler

Pour insérer une valeur au milieu d'un tableau, il faut **décaler** toutes les suivantes. Dans une liste chaînée, il suffit de **changer deux liens**.

<figure class="graphe diagramme">
<svg viewBox="0 0 360 157" role="img" aria-label="Insérer sans décaler. Deux liens changent, aucune valeur ne bouge.">
<rect class="ombre" x="14" y="17" width="76" height="46" rx="9"/><rect class="b donnee" x="14" y="14" width="76" height="46" rx="9"/><text class="t sur-donnee" x="52" y="42">12</text><rect class="ombre" x="270" y="17" width="76" height="46" rx="9"/><rect class="b donnee" x="270" y="14" width="76" height="46" rx="9"/><text class="t sur-donnee" x="308" y="42">7</text><rect class="ombre" x="142" y="103" width="76" height="46" rx="9"/><rect class="b action" x="142" y="100" width="76" height="46" rx="9"/><text class="t sur-action" x="180" y="121">9</text><text class="petit sur-action" x="180" y="138">nouveau</text><path class="f " d="M94 37L259.0 37.0"/><path class="pointe " d="M266 37L259.0 41.5L259.0 32.5Z"/><text class="petit accent" x="180" y="28">ancien lien, remplacé</text><path class="f " d="M52 64L52 123L131.0 123.0"/><path class="pointe " d="M138 123L131.0 127.5L131.0 118.5Z"/><text class="petit accent" x="38" y="96">2</text><path class="f " d="M222 123L308 123L308.0 72.0"/><path class="pointe " d="M308 65L312.5 72.0L303.5 72.0Z"/><text class="petit accent" x="322" y="96">1</text>
</svg>
<figcaption><strong>Figure 10. Insérer sans décaler</strong> <span>Deux liens changent, aucune valeur ne bouge.</span></figcaption>
</figure>

```python
# Insérer 9 après le premier maillon : 12 -> 9 -> 7
nouveau = Maillon(9, tete.suivant)   # 1. le nouveau pointe vers 7
tete.suivant = nouveau               # 2. 12 pointe vers le nouveau

# Retirer ce maillon : on saute par-dessus
tete.suivant = tete.suivant.suivant
```

**L'ordre compte.** Si l'on écrit d'abord `tete.suivant = nouveau` sans avoir relié le nouveau, la suite de la liste est perdue.

| Besoin | Tableau | Liste chaînée |
|---|---|---|
| lire la case numéro i | immédiat | il faut parcourir |
| insérer en tête | décaler tout | changer un lien |

En pratique, la liste de Python est un tableau, et `deque` s'occupe des ajouts aux deux bouts. La liste chaînée s'étudie pour comprendre les **références** : on la retrouve dans les arbres et les graphes.

<div class="jeu-quiz" data-id="algoq13" data-bonne="0" data-oui="Oui : d'abord relier le nouveau à la suite." data-non="Que devient la suite si on coupe le lien d'abord ?">
<p><strong>À toi :</strong> pour insérer après <code>a</code>, que fait-on en premier ?</p>
<button type="button" data-choix="0"><code>nouveau.suivant = a.suivant</code></button>
<button type="button" data-choix="1"><code>a.suivant = nouveau</code></button>
<button type="button" data-choix="2"><code>a = nouveau</code></button>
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
<figcaption><strong>Figure 11. La pile</strong> <span>Dernier arrivé, premier sorti, comme des assiettes.</span></figcaption>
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
| insérer et retirer souvent sans décaler | liste chaînée |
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

### Exercice 9 : Parcourir la chaîne

La liste chaînée est déjà construite. Écris `somme(tete)`, qui additionne les valeurs en suivant les liens.

Avec la saisie

```
12 7 30
```

le programme affiche

```
49
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

**Python**

```python
class Maillon:
    def __init__(self, valeur, suivant=None):
        self.valeur = valeur
        self.suivant = suivant


def construire(valeurs):
    tete = None
    for i in range(len(valeurs) - 1, -1, -1):
        tete = Maillon(valeurs[i], tete)
    return tete


def somme(tete):
    total = 0
    courant = tete
    while courant is not None:
        total += courant.valeur
        courant = courant.suivant
    return total


print(somme(construire([int(x) for x in input().split()])))
```

**JavaScript**

```javascript
class Maillon {
  constructor(valeur, suivant = null) {
    this.valeur = valeur;
    this.suivant = suivant;
  }
}

function construire(valeurs) {
  let tete = null;
  for (let i = valeurs.length - 1; i >= 0; i--) {
    tete = new Maillon(valeurs[i], tete);
  }
  return tete;
}

function somme(tete) {
  let total = 0;
  let courant = tete;
  while (courant !== null) {
    total += courant.valeur;
    courant = courant.suivant;
  }
  return total;
}

console.log(somme(construire(input().split(" ").map(Number))));
```

</details>

### Exercice 10 : Insérer à sa place

La liste chaînée est triée. Écris `inserer(tete, valeur)` pour qu'elle le reste, et renvoie la tête (elle peut changer).

Avec la saisie

```
3 8 12
9
```

le programme affiche

```
3
8
9
12
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

**Python**

```python
class Maillon:
    def __init__(self, valeur, suivant=None):
        self.valeur = valeur
        self.suivant = suivant


def construire(valeurs):
    tete = None
    for i in range(len(valeurs) - 1, -1, -1):
        tete = Maillon(valeurs[i], tete)
    return tete


def inserer(tete, valeur):
    # Plus petite que la première : elle devient la tête
    if tete is None or valeur < tete.valeur:
        return Maillon(valeur, tete)
    courant = tete
    while courant.suivant is not None and courant.suivant.valeur < valeur:
        courant = courant.suivant
    courant.suivant = Maillon(valeur, courant.suivant)
    return tete


tete = construire([int(x) for x in input().split()])
courant = inserer(tete, int(input()))
while courant is not None:
    print(courant.valeur)
    courant = courant.suivant
```

**JavaScript**

```javascript
class Maillon {
  constructor(valeur, suivant = null) {
    this.valeur = valeur;
    this.suivant = suivant;
  }
}

function construire(valeurs) {
  let tete = null;
  for (let i = valeurs.length - 1; i >= 0; i--) {
    tete = new Maillon(valeurs[i], tete);
  }
  return tete;
}

function inserer(tete, valeur) {
  // Plus petite que la première : elle devient la tête
  if (tete === null || valeur < tete.valeur) {
    return new Maillon(valeur, tete);
  }
  let courant = tete;
  while (courant.suivant !== null && courant.suivant.valeur < valeur) {
    courant = courant.suivant;
  }
  courant.suivant = new Maillon(valeur, courant.suivant);
  return tete;
}

const tete = construire(input().split(" ").map(Number));
let courant = inserer(tete, Number(input()));
while (courant !== null) {
  console.log(courant.valeur);
  courant = courant.suivant;
}
```

</details>

### Défi : Voir un tri

Un histogramme dessiné par la tortue montre ce que fait un tri : avant, puis après.

**Ce défi se fait sur ton ordinateur.** [Récupère le parcours](../demarrer.md#2-recuperer-les-exercices), puis ouvre un terminal dans `exercices/algo/` et tape `python defi.py`. Une fenêtre de dessin s'ouvre : ferme-la pour terminer.

Pour jouer, sans note ni correction. Quelques pistes :

- Remplace `sorted` par ton propre tri à bulles.
- Dessine l'état après chaque passage, d'une couleur différente.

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
