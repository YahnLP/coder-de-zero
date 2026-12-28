import random

toi = input("pierre, feuille ou ciseaux ? ")
machine = random.choice(["pierre", "feuille", "ciseaux"])
print("Toi :", toi, "/ Machine :", machine)

if toi == machine:
    print("Égalité")
elif toi == "pierre" and machine == "ciseaux":
    print("Gagné !")
elif toi == "feuille" and machine == "pierre":
    print("Gagné !")
elif toi == "ciseaux" and machine == "feuille":
    print("Gagné !")
else:
    print("Perdu")
