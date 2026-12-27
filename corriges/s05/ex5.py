def est_premier(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True

if est_premier(int(input())):
    print("oui")
else:
    print("non")
