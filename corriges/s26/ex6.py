mots = input().split()
print(*sorted(mots, key=lambda m: (len(m), m)))
