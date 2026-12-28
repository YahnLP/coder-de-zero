def rebours(n):
    while n > 0:
        yield n
        n -= 1


print(*rebours(int(input())))
