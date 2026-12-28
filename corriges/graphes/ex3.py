import json

niveau = [json.loads(input())]
while niveau:
    print(*[n["nom"] for n in niveau])
    niveau = [e for n in niveau for e in n["enfants"]]
