v = [int(x) for x in input().split()]
print(sum(x * x for x in v if x % 2 == 0))
