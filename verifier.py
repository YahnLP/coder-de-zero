"""Correcteur : python verifier.py s01 [--dossier corriges]"""
import argparse, json, subprocess, sys, tempfile
from pathlib import Path

p = argparse.ArgumentParser()
p.add_argument("semaine")
p.add_argument("--dossier", default="exercices")
a = p.parse_args()
racine = Path(__file__).resolve().parent
tests = racine / "exercices" / a.semaine / "tests.json"
if not tests.is_file():
    sys.exit("Semaine inconnue : " + a.semaine)

reussis = 0
tous = json.loads(tests.read_text(encoding="utf-8"))
for nom, cas in tous.items():
    dossier = racine / a.dossier / a.semaine
    programme = dossier / (nom + ".py")
    commande = [sys.executable, str(programme)]
    if (dossier / (nom + ".js")).is_file():
        commande = ["node", str(dossier / (nom + ".js"))]
    message = ""
    for c in cas:
        with tempfile.TemporaryDirectory() as temp:
            try:
                r = subprocess.run(
                    commande, cwd=temp,
                    input=c["entree"] + "\n", capture_output=True,
                    text=True, encoding="utf-8", timeout=5,
                    env={**__import__("os").environ, "PYTHONIOENCODING": "utf-8"})
            except FileNotFoundError:
                message = "Node.js est introuvable : voir la page Démarrer"
                break
            except subprocess.TimeoutExpired:
                message = "le programme ne s'arrête pas (boucle infinie ?)"
                break
        obtenu = r.stdout.rstrip()
        if r.returncode != 0:
            message = (r.stderr.strip().splitlines() or ["erreur"])[-1]
        elif obtenu != c["sortie"]:
            message = f"saisie {c['entree']!r} : attendu {c['sortie']!r}, obtenu {obtenu!r}"
        if message:
            break
    reussis += not message
    print(nom, "REUSSI" if not message else "A REVOIR : " + message)
print(f"{reussis}/{len(tous)} exercices réussis")
sys.exit(0 if reussis == len(tous) else 1)
