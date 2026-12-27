def appliquer(f, g, x):
    return g(f(x))

print(appliquer(lambda n: n + 1, lambda n: n * 2, int(input())))
