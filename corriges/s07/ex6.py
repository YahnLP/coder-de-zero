paires = input().split()
phrase = input().split()
d = {}
for p in paires:
    a, b = p.split(":")
    d[a] = b
print(*[d.get(m, m) for m in phrase])
