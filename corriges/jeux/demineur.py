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
