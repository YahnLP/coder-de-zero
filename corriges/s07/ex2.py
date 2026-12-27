mots = input().split()
cible = input()
compte = {}
for m in mots:
    compte[m] = compte.get(m, 0) + 1
print(compte.get(cible, 0))
