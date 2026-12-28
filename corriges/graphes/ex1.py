import json


def taille(noeud):
    return 1 + sum(taille(e) for e in noeud["enfants"])


def hauteur(noeud):
    return 1 + max((hauteur(e) for e in noeud["enfants"]), default=0)


arbre = json.loads(input())
print(taille(arbre), hauteur(arbre))
