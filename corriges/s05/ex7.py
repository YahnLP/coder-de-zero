def calculer_total(prix, quantite=1):
    return prix * quantite


prix = int(input())
quantite = input()
if quantite == "-":
    print(calculer_total(prix))
else:
    print(calculer_total(prix, int(quantite)))
