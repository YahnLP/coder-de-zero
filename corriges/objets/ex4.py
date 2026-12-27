class Rectangle:
    def __init__(self, largeur, hauteur):
        self.largeur = largeur
        self.hauteur = hauteur

    def aire(self):
        return self.largeur * self.hauteur

class Carre:
    def __init__(self, cote):
        self.cote = cote

    def aire(self):
        return self.cote * self.cote

formes = [Rectangle(2, 3), Carre(int(input()))]
total = 0
for forme in formes:
    total += forme.aire()
print(total)
