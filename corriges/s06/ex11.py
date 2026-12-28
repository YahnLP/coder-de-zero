grille = []
for _ in range(int(input())):
    grille.append([int(x) for x in input().split()])
for ligne in grille:
    print(sum(ligne))
