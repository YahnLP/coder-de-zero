places = int(input())
carnet = []
compteur = 0
ligne = input()
while ligne != "fin":
    mots = ligne.split()
    nom, billet = mots[0], mots[1]
    invite = len(mots) == 3
    valable = billet != "-" and billet not in carnet
    if (invite or valable) and compteur < places:
        if not invite:
            carnet.append(billet)
        compteur += 1
        print(nom)
    ligne = input()
