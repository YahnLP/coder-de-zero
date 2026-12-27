taches = []
while True:
    mot, _, reste = input().partition(" ")
    if mot == "quitter":
        break
    if mot == "ajouter":
        taches.append(reste)
    elif mot == "lister":
        for i, t in enumerate(taches, 1):
            print(i, t)
