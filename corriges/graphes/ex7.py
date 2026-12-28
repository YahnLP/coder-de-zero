voisins = {}
ligne = input()
while ligne != "fin":
    noms = ligne.split()
    for n in noms:
        voisins.setdefault(n, set())
    if len(noms) == 2:
        voisins[noms[0]].add(noms[1])
        voisins[noms[1]].add(noms[0])
    ligne = input()
vus = set()
groupes = []
for depart in sorted(voisins):
    if depart in vus:
        continue
    groupe, pile = [], [depart]
    vus.add(depart)
    while pile:
        x = pile.pop()
        groupe.append(x)
        for v in voisins[x]:
            if v not in vus:
                vus.add(v)
                pile.append(v)
    groupes.append(sorted(groupe))
print(len(groupes))
for g in groupes:
    print(*g)
