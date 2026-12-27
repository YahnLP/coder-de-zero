v = input().split()
vus = set()
r = "non"
for x in v:
    if x in vus:
        r = "oui"
    vus.add(x)
print(r)
