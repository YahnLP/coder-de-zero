import hashlib, hmac, os
choisi = input()
essai = input()
sel = os.urandom(16)
def empreinte(mot):
    return hashlib.pbkdf2_hmac("sha256", mot.encode(), sel, 200000)
print("ok" if hmac.compare_digest(empreinte(choisi), empreinte(essai)) else "refus")
