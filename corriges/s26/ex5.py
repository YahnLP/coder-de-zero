from functools import reduce
v = [int(x) for x in input().split()]
print(reduce(lambda a, b: a * b, v, 1))
