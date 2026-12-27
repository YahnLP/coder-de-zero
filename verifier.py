"""Correcteur : python verifier.py s01 [--dossier corriges]"""
import argparse, json, os, shlex, subprocess, sys, tempfile
from pathlib import Path

p = argparse.ArgumentParser()
p.add_argument("semaine")
p.add_argument("--dossier", default="exercices")
p.add_argument("--commande", help="commande d'un autre langage, {} = le fichier")
p.add_argument("--extension")
a = p.parse_args()
if bool(a.commande) != bool(a.extension):
    sys.exit("--commande et --extension vont ensemble")
racine = Path(__file__).resolve().parent
tests = racine / "exercices" / a.semaine / "tests.json"
if not tests.is_file():
    sys.exit("Semaine inconnue : " + a.semaine)

# Pour le SQL : la saisie crée les tables, le fichier contient une requête.
SQL = """
import sqlite3, sys
base = sqlite3.connect(':memory:')
base.executescript(sys.stdin.read())
requete = open(sys.argv[1], encoding='utf-8').read()
for ligne in base.execute(requete):
    print('|'.join(map(str, ligne)))
"""

reussis = 0
tous = json.loads(tests.read_text(encoding="utf-8"))
for nom, cas in tous.items():
    dossier = racine / a.dossier / a.semaine
    programme = dossier / (nom + ".py")
    commande = [sys.executable, str(programme)]
    if (dossier / (nom + ".js")).is_file():
        commande = ["node", str(dossier / (nom + ".js"))]
    if (dossier / (nom + ".java")).is_file():
        commande = ["java", "-Dfile.encoding=UTF-8", "-Dstdout.encoding=UTF-8", str(dossier / (nom + ".java"))]
    if (dossier / (nom + ".sql")).is_file():
        commande = [sys.executable, "-c", SQL, str(dossier / (nom + ".sql"))]
    message = ""
    if a.commande:
        programme = dossier / (nom + "." + a.extension)
        commande = [m.replace("{}", str(programme)) for m in shlex.split(a.commande, posix=os.name != "nt")]
    compile_dir = tempfile.TemporaryDirectory()
    if not a.commande and (dossier / (nom + ".c")).is_file():
        binaire = str(Path(compile_dir.name) / "programme.exe")
        try:
            r = subprocess.run(["gcc", "-std=c11", str(dossier / (nom + ".c")), "-o", binaire],
                               capture_output=True, text=True)
            commande = [binaire]
            if r.returncode != 0:
                message = next((x for x in r.stderr.splitlines() if "error" in x), "erreur de compilation")
        except FileNotFoundError:
            message = "gcc est introuvable : voir la page Démarrer"
    for c in [] if message else cas:
        with tempfile.TemporaryDirectory() as temp:
            try:
                r = subprocess.run(
                    commande, cwd=temp,
                    input=c["entree"] + "\n", capture_output=True,
                    text=True, encoding="utf-8", timeout=30,
                    env={**__import__("os").environ, "PYTHONIOENCODING": "utf-8"})
            except FileNotFoundError:
                message = commande[0] + " est introuvable : voir la page Démarrer"
                break
            except subprocess.TimeoutExpired:
                message = "le programme ne s'arrête pas (boucle infinie ?)"
                break
        obtenu = r.stdout.rstrip()
        if r.returncode != 0:
            lignes = r.stderr.strip().splitlines() or ["erreur"]
            # Java place le message utile avant la dernière ligne.
            utiles = [x for x in lignes if "error:" in x or "Exception" in x]
            message = utiles[0] if commande[0] == "java" and utiles else lignes[-1]
        elif obtenu != c["sortie"]:
            message = f"saisie {c['entree']!r} : attendu {c['sortie']!r}, obtenu {obtenu!r}"
        if message:
            break
    compile_dir.cleanup()
    reussis += not message
    print(nom, "REUSSI" if not message else "A REVOIR : " + message)
print(f"{reussis}/{len(tous)} exercices réussis")
sys.exit(0 if reussis == len(tous) else 1)
