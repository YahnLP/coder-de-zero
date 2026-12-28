voisins = {}
ligne = input()
while ligne != "fin":
    a, b = ligne.split()
    voisins.setdefault(a, set()).add(b)
    voisins.setdefault(b, set()).add(a)
    ligne = input()
for ville in sorted(voisins):
    print(ville + ":", *sorted(voisins[ville]))
