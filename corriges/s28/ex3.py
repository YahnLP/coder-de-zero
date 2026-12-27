v = [int(x) for x in input().split()]
x = int(input())
d, f, r = 0, len(v) - 1, -1
while d <= f:
    m = (d + f) // 2
    if v[m] == x:
        r = m
        break
    if v[m] < x:
        d = m + 1
    else:
        f = m - 1
print(r)
