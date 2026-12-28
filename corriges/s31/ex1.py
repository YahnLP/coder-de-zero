nombres = [int(x) for x in input().split()]
print(*sorted(nombres))
print(*sorted(nombres, reverse=True))
