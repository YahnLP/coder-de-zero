def lire_age(texte):
    age = int(texte)
    if age < 0:
        raise ValueError("âge négatif")
    return age


try:
    print(lire_age(input()))
except ValueError:
    print("refusé")
