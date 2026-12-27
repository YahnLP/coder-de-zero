taches = []
while True:
    mot, _, reste = input().partition(" ")
    if mot == "quitter":
        break
    if mot == "ajouter":
        taches.append(reste)
    elif mot == "compter":
        print(len(taches))
