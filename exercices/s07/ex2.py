mots = input().split()
cible = input()
compte = {}
for m in mots:
    compte[m] = 1
print(compte.get(cible, 0))
