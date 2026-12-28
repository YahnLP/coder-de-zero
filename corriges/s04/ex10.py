secret = input()
essais = 0
reponse = ""
while essais < 3 and reponse != secret:
    reponse = input()
    essais += 1
if reponse == secret:
    print("ouvert", essais)
else:
    print("bloqué")
