v = [int(x) for x in input().split()]
for i in range(len(v)):
    m = i
    for j in range(i + 1, len(v)):
        if v[j] < v[m]:
            m = j
    v[i], v[m] = v[m], v[i]
print(*v)
