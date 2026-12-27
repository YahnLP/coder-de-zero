n = int(input())
mots = []
for i in range(n):
    mots.append(input())
for i in range(n - 1, -1, -1):
    print(mots[i])
