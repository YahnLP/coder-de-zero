# Carnet de lectures : le dictionnaire associe chaque titre à sa note (1 à 5)
livres = {}


def ajouter(reste):
    note, _, titre = reste.partition(" ")
    titre = titre.strip()
    if note not in ("1", "2", "3", "4", "5") or not titre:
        print("refus")
        return
    livres[titre] = int(note)


def lister():
    if not livres:
        print("aucune lecture")
    for titre, note in livres.items():
        print(f"{titre} : {note}")


def moyenne():
    if not livres:
        print("aucune lecture")
    else:
        print(f"{sum(livres.values()) / len(livres):.1f}")


def sauver():
    with open("carnet.txt", "w", encoding="utf-8") as f:
        for titre, note in livres.items():
            f.write(f"{note} {titre}\n")


def charger():
    # Un fichier absent n'est pas une panne : on prévient et on continue
    try:
        with open("carnet.txt", encoding="utf-8") as f:
            lignes = f.read().splitlines()
    except FileNotFoundError:
        print("aucun fichier")
        return
    livres.clear()
    for ligne in lignes:
        ajouter(ligne)


def retirer(titre):
    if livres.pop(titre, None) is None:
        print("inconnu")


def meilleures():
    if not livres:
        print("aucune lecture")
        return
    haut = max(livres.values())
    for titre in sorted(t for t, n in livres.items() if n == haut):
        print(titre)


# Boucle principale : une commande par ligne, jusqu'à « quitter »
while True:
    commande, _, reste = input().partition(" ")
    if commande == "quitter":
        break
    elif commande == "ajouter":
        ajouter(reste)
    elif commande == "lister":
        lister()
    elif commande == "moyenne":
        moyenne()
    elif commande == "sauver":
        sauver()
    elif commande == "vider":
        livres.clear()
    elif commande == "charger":
        charger()
    elif commande == "retirer":
        retirer(reste)
    elif commande == "meilleures":
        meilleures()
    else:
        print("inconnu")
