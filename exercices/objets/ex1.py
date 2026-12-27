class Animal:
    def cri(self):
        return "..."

class Chien(Animal):
    pass  # à toi : remplace cette ligne

animal = Chien()
print(animal.cri())
