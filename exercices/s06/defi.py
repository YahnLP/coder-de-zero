ALPHABET = "abcdefghijklmnopqrstuvwxyz"

message = input("Message ? ")
decalage = 3
secret = ""
for lettre in message:
    if lettre in ALPHABET:
        position = (ALPHABET.index(lettre) + decalage) % 26
        secret = secret + ALPHABET[position]
    else:
        secret = secret + lettre
print(secret)
