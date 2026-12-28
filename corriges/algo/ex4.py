v = [int(x) for x in input().split()]
for i in range(1, len(v)):
    valeur = v[i]
    j = i - 1
    while j >= 0 and v[j] > valeur:
        v[j + 1] = v[j]
        j -= 1
    v[j + 1] = valeur
    print(*v)
