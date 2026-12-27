taches = []
while True:
    mot, _, reste = input().partition(" ")
    if mot == "quitter":
        break
    if mot == "ajouter":
        taches.append(reste)
    elif mot == "chercher":
        trouvees = [t for t in taches if reste in t]
        if trouvees:
            for t in trouvees:
                print(t)
        else:
            print("rien")
