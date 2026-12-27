def max2(a, b):
    if a > b:
        return a
    return b

a, b, c = int(input()), int(input()), int(input())
print(max2(max2(a, b), c))
