"""Le pendu : deviner un mot, lettre par lettre."""
import random

MOTS = ["python", "boucle", "fonction", "variable", "clavier"]
VIES = 7


def masquer(mot, trouvees):
    """Renvoie le mot, avec un tiret pour chaque lettre inconnue."""
    visible = ""
    for lettre in mot:
        if lettre in trouvees:
            visible += lettre
        else:
            visible += "_"
    return visible


def jouer():
    """Déroule une partie."""
    mot = random.choice(MOTS)
    trouvees = set()
    vies = VIES
    while vies > 0 and masquer(mot, trouvees) != mot:
        print(masquer(mot, trouvees), "- vies :", vies)
        lettre = input("Une lettre ? ").strip().lower()
        if len(lettre) != 1 or lettre in trouvees:
            print("Propose une seule lettre, pas déjà jouée.")
            continue
        trouvees.add(lettre)
        if lettre not in mot:
            vies -= 1
    if vies > 0:
        print("Gagné :", mot)
    else:
        print("Perdu, c'était :", mot)


jouer()
