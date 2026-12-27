class Animal:
    def cri(self):
        return "..."

class Chien(Animal):
    def cri(self):
        return "Ouaf"

animal = Chien()
print(animal.cri())
