from collections import deque

file = deque()
ligne = input()
while ligne != "fin":
    if ligne == "servir":
        print(file.popleft() if file else "personne")
    else:
        file.append(ligne.split()[1])
    ligne = input()
print(len(file))
