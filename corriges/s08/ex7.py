import json

fiche = json.loads(input())
print(fiche["nom"], sum(fiche["notes"]))
