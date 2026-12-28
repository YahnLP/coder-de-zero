class Livre:
    def __init__(self, titre, pages):
        self.titre = titre
        self.pages = pages

    def __str__(self):
        return f"{self.titre} ({self.pages} pages)"


print(Livre(input(), int(input())))
