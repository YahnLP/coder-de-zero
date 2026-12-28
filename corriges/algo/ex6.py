texte = input()
paires = {")": "(", "]": "[", "}": "{"}
pile = []
correct = True
for c in texte:
    if c in "([{":
        pile.append(c)
    elif c in paires:
        if not pile or pile.pop() != paires[c]:
            correct = False
            break
print("correct" if correct and not pile else "incorrect")
