MORSE = {"s": "...", "o": "---", "e": ".", "t": "-", "a": ".-", "n": "-."}

mot = input("Mot à traduire ? ")
for lettre in mot:
    print(MORSE.get(lettre, "?"), end=" ")
