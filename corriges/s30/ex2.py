import hashlib, hmac, os
choisi = input()
essai = input()
sel = os.urandom(16)
def empreinte(mot):
    return hashlib.pbkdf2_hmac("sha256", mot.encode(), sel, 200000)
connu = empreinte(choisi)
print("ok" if hmac.compare_digest(connu, empreinte(essai)) else "refus")
