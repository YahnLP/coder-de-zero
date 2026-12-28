v = [int(x) for x in input().split()]
for i in range(len(v) - 1):
    petit = i
    for j in range(i + 1, len(v)):
        if v[j] < v[petit]:
            petit = j
    v[i], v[petit] = v[petit], v[i]
    print(*v)
