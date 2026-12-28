a = [int(x) for x in input().split()]
b = [int(x) for x in input().split()]
resultat = []
i = j = 0
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        resultat.append(a[i])
        i += 1
    else:
        resultat.append(b[j])
        j += 1
resultat += a[i:] + b[j:]
print(*resultat)
