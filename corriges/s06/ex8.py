nom = input()
initiales = [mot[0].upper() + "." for mot in nom.split()]
print("".join(initiales))
