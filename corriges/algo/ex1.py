nombres = [int(x) for x in input().split()]
meilleur = 0
for i in range(1, len(nombres)):
    if nombres[i] > nombres[meilleur]:
        meilleur = i
print(nombres[meilleur], meilleur + 1)
