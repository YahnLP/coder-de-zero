v = [int(x) for x in input().split()]
grand = max(v)
print(max(x for x in v if x != grand))
