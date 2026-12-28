import json


def somme(liste):
    total = 0
    for x in liste:
        if isinstance(x, list):
            total += somme(x)
        else:
            total += x
    return total


print(somme(json.loads(input())))
