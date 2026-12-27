while True:
    try:
        n = int(input())
        break
    except ValueError:
        print("invalide")
print(2 * n)
