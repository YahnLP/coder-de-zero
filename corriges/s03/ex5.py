annee = int(input())
if annee % 400 == 0 or (annee % 4 == 0 and annee % 100 != 0):
    print("oui")
else:
    print("non")
