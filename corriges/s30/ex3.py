s = input()
valide = s.isascii() and s.isdigit() and 1 <= int(s) <= 9999
print("ok" if valide else "refus")
