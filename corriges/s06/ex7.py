def extremes(valeurs):
    return min(valeurs), max(valeurs)


notes = [int(x) for x in input().split()]
petit, grand = extremes(notes)
print(petit, grand)
