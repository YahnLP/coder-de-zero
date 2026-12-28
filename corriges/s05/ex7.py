def calculer_total(prix, quantite=1):
    return prix * quantite


saisie = input().split()
if len(saisie) == 1:
    print(calculer_total(int(saisie[0])))
else:
    print(calculer_total(int(saisie[0]), int(saisie[1])))
