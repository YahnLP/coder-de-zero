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
