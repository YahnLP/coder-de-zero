places = int(input())
carnet = []
compteur = 0
ligne = input()
while ligne != "fin":
    nom, billet = ligne.split()
    if billet != "-" and billet not in carnet and compteur < places:
        carnet.append(billet)
        compteur += 1
        print(nom)
    ligne = input()
