voix = {}
n = input()
while n != "fin":
    voix[n] = voix.get(n, 0) + 1
    n = input()
print(max(voix, key=voix.get))
