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
