def inserer(noeud, v):
    if noeud is None:
        return {"v": v, "g": None, "d": None}
    if v < noeud["v"]:
        noeud["g"] = inserer(noeud["g"], v)
    elif v > noeud["v"]:
        noeud["d"] = inserer(noeud["d"], v)
    return noeud


def prefixe(n):
    return [] if n is None else [n["v"]] + prefixe(n["g"]) + prefixe(n["d"])


def infixe(n):
    return [] if n is None else infixe(n["g"]) + [n["v"]] + infixe(n["d"])


racine = None
for v in [int(x) for x in input().split()]:
    racine = inserer(racine, v)
print(*prefixe(racine))
print(*infixe(racine))
