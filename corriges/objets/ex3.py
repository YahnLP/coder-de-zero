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
        self._moteur.demarrer()

    def etat(self):
        return "en route" if self._moteur.tourne() else "arrêtée"

v = Voiture()
print(v.etat())
v.demarrer()
print(v.etat())
