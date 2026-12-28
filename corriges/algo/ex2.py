valeurs = [int(x) for x in input().split()]
cible = int(input())
bas, haut = 0, len(valeurs) - 1
resultat = "absent"
while bas <= haut:
    milieu = (bas + haut) // 2
    print(valeurs[milieu])
    if valeurs[milieu] == cible:
        resultat = "trouvé"
        break
    if valeurs[milieu] < cible:
        bas = milieu + 1
    else:
        haut = milieu - 1
print(resultat)
