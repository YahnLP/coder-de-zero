mots = input().split()
vus = []
for m in mots:
    if m not in vus:
        vus.append(m)
print(*vus)
