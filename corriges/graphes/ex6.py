from collections import deque

depart, arrivee = input().split()
voisins = {}
ligne = input()
while ligne != "fin":
    a, b = ligne.split()
    voisins.setdefault(a, set()).add(b)
    voisins.setdefault(b, set()).add(a)
    ligne = input()
venu_de = {depart: None}
file = deque([depart])
while file:
    ville = file.popleft()
    for v in sorted(voisins.get(ville, ())):
        if v not in venu_de:
            venu_de[v] = ville
            file.append(v)
if arrivee not in venu_de:
    print("aucun")
else:
    chemin = []
    ville = arrivee
    while ville is not None:
        chemin.append(ville)
        ville = venu_de[ville]
    print(*reversed(chemin))
