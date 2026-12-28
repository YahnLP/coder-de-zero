def est_premier(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True

n = int(input())
for i in range(2, n + 1):
    if est_premier(i):
        print(i, end=" ")
