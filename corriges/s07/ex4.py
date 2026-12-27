mot = input()
c = {}
for l in mot:
    c[l] = c.get(l, 0) + 1
for l in sorted(c):
    print(l, c[l])
