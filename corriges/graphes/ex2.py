import json


def afficher(noeud, niveau=0):
    print("  " * niveau + noeud["nom"])
    for enfant in noeud["enfants"]:
        afficher(enfant, niveau + 1)


afficher(json.loads(input()))
