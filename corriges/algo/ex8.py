joueurs = []
ligne = input()
while ligne != "fin":
    nom, points = ligne.split()
    joueurs.append((nom, int(points)))
    ligne = input()
joueurs.sort(key=lambda j: (-j[1], j[0]))
for rang, (nom, points) in enumerate(joueurs, start=1):
    print(f"{rang}. {nom} {points}")
