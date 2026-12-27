ligne = input()
while ligne != "fin":
    with open("journal.txt", "a", encoding="utf-8") as f:
        f.write(ligne + "\n")
    ligne = input()
try:
    with open("journal.txt", encoding="utf-8") as f:
        print(len(f.readlines()))
except FileNotFoundError:
    print(0)
