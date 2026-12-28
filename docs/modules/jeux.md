# Jeux à programmer

**Objectif.** Construire de vrais petits jeux, du début à la fin.

**Ces projets se font sur ton ordinateur.** [Récupère le parcours](../demarrer.md#2-recuperer-les-exercices), ouvre `exercices/jeux/`, écris ton jeu dans le fichier qui porte son nom, puis lance-le dans un terminal : `python pendu.py`. Ils ne sont pas notés.

Commence après la semaine 7. Prends les jeux dans l'ordre : chacun prépare le suivant.

## La méthode

1. Joue une partie **sur papier** et note les règles.
2. Liste les **données** : que faut-il retenir d'un tour à l'autre ?
3. Avance **un jalon à la fois**, et lance le programme après chacun.
4. N'ouvre le corrigé qu'après avoir essayé. Ta solution peut être différente et juste.

## Une grille, c'est une liste de listes

Puissance 4 et le démineur se jouent sur une grille. On la représente par une liste dont chaque élément est une ligne.

```python
grille = [[".", ".", "."],
          [".", "X", "."]]
print(grille[1][1])          # ligne 1, colonne 1 : X
grille[0][2] = "O"           # on modifie une case
for ligne in grille:
    print(" ".join(ligne))   # colle les cases avec une espace
```

On écrit toujours `grille[ligne][colonne]`, et on compte à partir de 0.

## Jeu 1 : Le pendu

La machine choisit un mot, tu proposes des lettres. Sept erreurs et c'est perdu.

**Tu vas utiliser :** boucle `while`, texte, ensembles.

**Les jalons :**

1. Afficher le mot avec un tiret par lettre.
2. Demander une lettre et la mémoriser dans un ensemble.
3. Retirer une vie si la lettre est absente.
4. Terminer : mot trouvé ou plus de vies.
5. Refuser une saisie vide, double ou déjà jouée.

??? note "Corrigé (après avoir essayé)"

    ```python
    """Le pendu : deviner un mot, lettre par lettre."""
    import random

    MOTS = ["python", "boucle", "fonction", "variable", "clavier"]
    VIES = 7


    def masquer(mot, trouvees):
        """Renvoie le mot, avec un tiret pour chaque lettre inconnue."""
        visible = ""
        for lettre in mot:
            if lettre in trouvees:
                visible += lettre
            else:
                visible += "_"
        return visible


    def jouer():
        """Déroule une partie."""
        mot = random.choice(MOTS)
        trouvees = set()
        vies = VIES
        while vies > 0 and masquer(mot, trouvees) != mot:
            print(masquer(mot, trouvees), "- vies :", vies)
            lettre = input("Une lettre ? ").strip().lower()
            if len(lettre) != 1 or lettre in trouvees:
                print("Propose une seule lettre, pas déjà jouée.")
                continue
            trouvees.add(lettre)
            if lettre not in mot:
                vies -= 1
        if vies > 0:
            print("Gagné :", mot)
        else:
            print("Perdu, c'était :", mot)


    jouer()
    ```

## Jeu 2 : Le morpion

Deux joueurs, une grille de 3 sur 3. La grille est une simple liste de 9 cases.

**Tu vas utiliser :** listes, fonctions, conditions.

**Les jalons :**

1. Afficher la grille.
2. Faire jouer un pion sur une case libre.
3. Alterner les deux joueurs.
4. Détecter les huit lignes gagnantes.
5. Annoncer le match nul.

??? note "Corrigé (après avoir essayé)"

    ```python
    """Le morpion à deux joueurs."""

    LIGNES = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6),
              (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]


    def afficher(cases):
        """Dessine la grille de 3 sur 3."""
        for debut in (0, 3, 6):
            print(" ".join(cases[debut:debut + 3]))


    def a_gagne(cases, pion):
        """Vrai si le pion occupe une des huit lignes."""
        for a, b, c in LIGNES:
            if cases[a] == cases[b] == cases[c] == pion:
                return True
        return False


    def demander_case(cases, pion):
        """Redemande tant que le choix n'est pas une case libre."""
        choix = input("Joueur " + pion + ", case (1 à 9) ? ")
        while choix not in cases or choix in ("X", "O"):
            choix = input("Case prise ou inconnue, recommence : ")
        return int(choix) - 1


    def jouer():
        """Déroule une partie."""
        cases = ["1", "2", "3", "4", "5", "6", "7", "8", "9"]
        pion = "X"
        for tour in range(9):
            afficher(cases)
            cases[demander_case(cases, pion)] = pion
            if a_gagne(cases, pion):
                afficher(cases)
                print("Victoire de", pion)
                return
            if pion == "X":
                pion = "O"
            else:
                pion = "X"
        afficher(cases)
        print("Match nul")


    jouer()
    ```

## Jeu 3 : Puissance 4

Les pions tombent au fond de la colonne. Quatre alignés gagnent.

**Tu vas utiliser :** grille à deux dimensions.

**Les jalons :**

1. Créer et afficher la grille vide.
2. Faire tomber un pion dans une colonne.
3. Refuser une colonne pleine.
4. Vérifier l'alignement horizontal, puis vertical, puis en diagonale.

??? note "Corrigé (après avoir essayé)"

    ```python
    """Puissance 4 à deux joueurs."""

    LARGEUR = 7
    HAUTEUR = 6
    DIRECTIONS = [(0, 1), (1, 0), (1, 1), (1, -1)]


    def creer_grille():
        """Renvoie une grille vide : une liste de lignes."""
        return [["."] * LARGEUR for ligne in range(HAUTEUR)]


    def afficher(grille):
        """Dessine la grille et les numéros de colonnes."""
        for ligne in grille:
            print(" ".join(ligne))
        print("1 2 3 4 5 6 7")


    def poser(grille, colonne, pion):
        """Fait tomber le pion. Renvoie sa ligne, ou None si tout est plein."""
        for ligne in range(HAUTEUR - 1, -1, -1):
            if grille[ligne][colonne] == ".":
                grille[ligne][colonne] = pion
                return ligne
        return None


    def compter(grille, ligne, colonne, pas_ligne, pas_colonne):
        """Compte les pions identiques qui suivent, dans un sens."""
        pion = grille[ligne][colonne]
        total = 0
        l, c = ligne + pas_ligne, colonne + pas_colonne
        while 0 <= l < HAUTEUR and 0 <= c < LARGEUR and grille[l][c] == pion:
            total += 1
            l, c = l + pas_ligne, c + pas_colonne
        return total


    def a_gagne(grille, ligne, colonne):
        """Vrai si le dernier pion posé complète un alignement de quatre."""
        for pl, pc in DIRECTIONS:
            avant = compter(grille, ligne, colonne, pl, pc)
            arriere = compter(grille, ligne, colonne, -pl, -pc)
            if 1 + avant + arriere >= 4:
                return True
        return False


    def jouer():
        """Déroule une partie."""
        grille = creer_grille()
        pion = "X"
        coups = 0
        while coups < LARGEUR * HAUTEUR:
            afficher(grille)
            choix = input("Joueur " + pion + ", colonne (1 à 7) ? ")
            if choix not in ("1", "2", "3", "4", "5", "6", "7"):
                continue
            colonne = int(choix) - 1
            ligne = poser(grille, colonne, pion)
            if ligne is None:
                print("Colonne pleine.")
                continue
            coups += 1
            if a_gagne(grille, ligne, colonne):
                afficher(grille)
                print("Victoire de", pion)
                return
            if pion == "X":
                pion = "O"
            else:
                pion = "X"
        print("Match nul")


    jouer()
    ```

## Jeu 4 : Le démineur

Cinq mines se cachent dans une grille. Chaque case ouverte indique combien de mines la touchent.

**Tu vas utiliser :** grille, ensembles, liste de cases à traiter.

**Les jalons :**

1. Placer les mines au hasard, sans doublon.
2. Trouver les voisines d'une case sans sortir de la grille.
3. Compter les mines autour d'une case.
4. Afficher la grille, cases fermées avec `#`.
5. Perdre sur une mine, gagner quand tout le reste est ouvert.
6. Ouvrir d'un coup toute une zone de zéros.

**L'indice pour le dernier jalon.** Garde une liste des cases à ouvrir. Tant qu'elle n'est pas vide, prends-en une ; si elle n'a aucune mine autour, ajoute ses voisines à la liste. C'est une boucle `while` dont la sortie est : « plus rien à ouvrir ».

??? note "Corrigé (après avoir essayé)"

    ```python
    """Le démineur, en mode texte."""
    import random

    TAILLE = 6
    MINES = 5


    def placer_mines():
        """Renvoie l'ensemble des positions (ligne, colonne) minées."""
        mines = set()
        while len(mines) < MINES:
            mines.add((random.randrange(TAILLE), random.randrange(TAILLE)))
        return mines


    def voisines(ligne, colonne):
        """Renvoie les cases qui touchent celle-ci, sans sortir de la grille."""
        cases = []
        for l in range(ligne - 1, ligne + 2):
            for c in range(colonne - 1, colonne + 2):
                dedans = 0 <= l < TAILLE and 0 <= c < TAILLE
                if dedans and (l, c) != (ligne, colonne):
                    cases.append((l, c))
        return cases


    def compter_mines(mines, ligne, colonne):
        """Compte les mines autour d'une case."""
        total = 0
        for case in voisines(ligne, colonne):
            if case in mines:
                total += 1
        return total


    def decouvrir(mines, visibles, depart):
        """Ouvre une case ; autour d'un zéro, ouvre aussi les voisines."""
        a_ouvrir = [depart]
        while len(a_ouvrir) > 0:
            ligne, colonne = a_ouvrir.pop()
            if (ligne, colonne) in visibles:
                continue
            visibles.add((ligne, colonne))
            if compter_mines(mines, ligne, colonne) == 0:
                a_ouvrir.extend(voisines(ligne, colonne))


    def afficher(mines, visibles, tout=False):
        """Dessine la grille ; avec tout=True, montre les mines."""
        print("  1 2 3 4 5 6")
        for l in range(TAILLE):
            symboles = []
            for c in range(TAILLE):
                if tout and (l, c) in mines:
                    symboles.append("*")
                elif (l, c) in visibles:
                    symboles.append(str(compter_mines(mines, l, c)))
                else:
                    symboles.append("#")
            print(l + 1, " ".join(symboles))


    def demander_case():
        """Redemande tant que la saisie n'est pas « ligne colonne »."""
        chiffres = ("1", "2", "3", "4", "5", "6")
        mots = input("Ligne et colonne (ex : 2 5) ? ").split()
        while len(mots) != 2 or mots[0] not in chiffres or mots[1] not in chiffres:
            mots = input("Deux nombres de 1 à 6 : ").split()
        return int(mots[0]) - 1, int(mots[1]) - 1


    def jouer():
        """Déroule une partie."""
        mines = placer_mines()
        visibles = set()
        while len(visibles) < TAILLE * TAILLE - MINES:
            afficher(mines, visibles)
            case = demander_case()
            if case in mines:
                afficher(mines, visibles, tout=True)
                print("Boum ! Perdu.")
                return
            decouvrir(mines, visibles, case)
        afficher(mines, visibles, tout=True)
        print("Bravo, toutes les cases sûres sont ouvertes.")


    jouer()
    ```

## Et après ?

- **Contre la machine :** au morpion, fais jouer l'ordinateur au hasard, puis apprends-lui à bloquer.
- **Plus grand :** au démineur, fais choisir la taille et le nombre de mines.
- **En images :** redessine un de ces jeux avec `turtle`, ou en page web avec `<canvas>`.
- **D'autres idées :** le serpent, le 2048, les allumettes, la bataille navale.
