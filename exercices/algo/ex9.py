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
    # à toi : parcourir les maillons et additionner leurs valeurs
    return 0


print(somme(construire([int(x) for x in input().split()])))
