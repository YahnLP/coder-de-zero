noms = input().split()
cherche = input()
debut = 0
fin = len(noms) - 1
resultat = "absent"
while debut <= fin and resultat == "absent":
    milieu = (debut + fin) // 2
    print(noms[milieu])
    if noms[milieu] == cherche:
        resultat = "trouve"
    elif noms[milieu] < cherche:
        debut = milieu + 1
    else:
        fin = milieu - 1
print(resultat)
