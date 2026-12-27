n = int(input())
annuaire = {}
for i in range(n):
    nom, numero = input().split()
    annuaire[nom] = numero
print(annuaire.get(input(), "inconnu"))
