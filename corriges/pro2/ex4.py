def ajouter(article, panier=None):
    if panier is None:
        panier = []
    panier.append(article)
    return panier

premier = ajouter(input())
second = ajouter(input())
print(" ".join(premier))
print(" ".join(second))
