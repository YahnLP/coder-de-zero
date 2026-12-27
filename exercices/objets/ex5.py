class Compte:
    def __init__(self):
        self.solde = 0

    def deposer(self, montant):
        self.solde += montant

c = Compte()
for x in input().split():
    c.deposer(int(x))
print(c.solde)
