class Document:
    def __init__(self, titre):
        self.titre = titre

    def decrire(self):
        return self.titre

class Livre(Document):
    def __init__(self, titre, auteur):
        super().__init__(titre)
        self.auteur = auteur

    def decrire(self):
        return super().decrire() + " par " + self.auteur

titre = input()
auteur = input()
print(Livre(titre, auteur).decrire())
