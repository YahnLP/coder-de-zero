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
