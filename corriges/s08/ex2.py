mots = [input(), input(), input()]
with open("mots.txt", "w", encoding="utf-8") as f:
    for m in mots:
        f.write(m + "\n")
with open("mots.txt", "r", encoding="utf-8") as f:
    for ligne in f:
        print(ligne.strip().upper())
