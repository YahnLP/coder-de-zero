lundi = set(input().split())
mardi = set(input().split())
communs = sorted(lundi & mardi)
if communs:
    print(*communs)
else:
    print("aucun")
