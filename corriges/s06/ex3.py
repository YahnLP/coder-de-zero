valeurs = [int(x) for x in input().split()]
cible = int(input())
total = 0
for v in valeurs:
    if v == cible:
        total += 1
print(total)
