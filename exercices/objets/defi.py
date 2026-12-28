class Monstre:
    def __init__(self, nom, vie, force):
        self.nom = nom
        self.vie = vie
        self.force = force

    def attaquer(self, cible):
        cible.vie -= self.force
        print(self.nom, "frappe", cible.nom, ": il reste", cible.vie)


gobelin = Monstre("Gobelin", 30, 8)
troll = Monstre("Troll", 50, 6)

while gobelin.vie > 0 and troll.vie > 0:
    gobelin.attaquer(troll)
    if troll.vie > 0:
        troll.attaquer(gobelin)
