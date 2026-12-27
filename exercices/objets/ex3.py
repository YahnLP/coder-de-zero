class Moteur:
    def __init__(self):
        self._tourne = False

    def demarrer(self):
        self._tourne = True

    def tourne(self):
        return self._tourne

class Voiture:
    def __init__(self):
        self._moteur = Moteur()

    def demarrer(self):
        pass  # à toi

    def etat(self):
        return "?"

v = Voiture()
print(v.etat())
v.demarrer()
print(v.etat())
