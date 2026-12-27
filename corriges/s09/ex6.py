def est_palindrome(texte):
    t = texte.replace(" ", "").lower()
    return t == t[::-1]

texte = input()
if est_palindrome(texte):
    print("oui")
else:
    print("non")
