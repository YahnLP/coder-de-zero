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
    # à toi : insérer à sa place dans la liste triée, puis renvoyer la tête
    return tete


tete = construire([int(x) for x in input().split()])
courant = inserer(tete, int(input()))
while courant is not None:
    print(courant.valeur)
    courant = courant.suivant
