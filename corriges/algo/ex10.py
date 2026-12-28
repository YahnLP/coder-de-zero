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
