nom = input("Ton nom ? ")
score = int(input("Ton score ? "))

with open("records.txt", "a", encoding="utf-8") as fichier:
    fichier.write(nom + ";" + str(score) + "\n")

with open("records.txt", encoding="utf-8") as fichier:
    for ligne in fichier:
        joueur, points = ligne.strip().split(";")
        print(joueur, ":", points, "points")
