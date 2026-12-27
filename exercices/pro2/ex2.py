# "Retire les doublons en gardant l'ordre d'arrivée"
mots = input().split()
print(" ".join(sorted(set(mots))))
