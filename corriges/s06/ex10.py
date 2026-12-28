nombres = [int(x) for x in input().split()]
print(sorted([n for n in nombres if n % 2 == 0]))
