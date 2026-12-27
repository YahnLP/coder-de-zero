v = [int(x) for x in input().split()]
m = sum(v) / len(v)
print(*[x for x in v if x > m])
