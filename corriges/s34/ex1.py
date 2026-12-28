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
    else:
        print("inconnu")
