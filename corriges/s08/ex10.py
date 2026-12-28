def reserver(places, demande):
    if demande <= 0:
        raise ValueError("demande invalide")
    if demande > places:
        raise ValueError("complet")
    return places - demande


try:
    print(reserver(int(input()), int(input())))
except ValueError as erreur:
    print(erreur)
