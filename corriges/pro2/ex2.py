mots = input().split()
vus = []
for mot in mots:
    if mot not in vus:
        vus.append(mot)
print(" ".join(vus))
