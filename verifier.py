"""Correcteur : python verifier.py s01 [--dossier corriges]"""
import argparse, json, os, re, shlex, subprocess, sys, tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from aide import comparer, expliquer

p = argparse.ArgumentParser()
p.add_argument("semaine")
p.add_argument("--langage", help="n'essayer que ce langage quand l'exercice en propose plusieurs")
p.add_argument("--dossier", default="exercices")
p.add_argument("--commande", help="commande d'un autre langage, {} = le fichier")
p.add_argument("--extension")
a = p.parse_args()
if bool(a.commande) != bool(a.extension):
    sys.exit("--commande et --extension vont ensemble")
racine = Path(__file__).resolve().parent
tests = racine / "exercices" / a.semaine / "tests.json"
if not tests.is_file():
    connues = sorted(x.parent.name for x in (racine / "exercices").glob("*/tests.json"))
    sys.exit("Dossier inconnu : " + a.semaine + ". Écris-le comme ceci : python verifier.py s01\nDossiers : " + " ".join(connues))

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
reussites = []
tous = json.loads(tests.read_text(encoding="utf-8"))
LANGAGES = ("py", "js", "java", "sql", "c", "rs", "go", "rb", "php", "ts", "tsx")


def essayer(nom, cas, ext):
    """Lance une version d'un exercice ; renvoie le message d'échec, vide si réussi."""
    programme = dossier / (nom + ".py")
    commande = [sys.executable, str(programme)]
    if ext == "js":
        commande = ["node", str(dossier / (nom + ".js"))]
    if ext == "java":
        commande = ["java", "-Dfile.encoding=UTF-8", "-Dstdout.encoding=UTF-8", str(dossier / (nom + ".java"))]
    if ext in ("ts", "tsx"):
        commande = ["node", str(racine / "outils" / "ts.mjs"), str(dossier / (nom + "." + ext))]
    if ext == "sql":
        commande = [sys.executable, "-c", SQL, str(dossier / (nom + ".sql"))]
    message = ""
    if ext in ("go", "rb", "php"):
        programme = dossier / (nom + "." + ext)
        commande = {"go": ["go", "run"], "rb": ["ruby"], "php": ["php"]}[ext] + [str(programme)]
    elif ext != "py":
        programme = dossier / (nom + "." + ext)
    if a.commande:
        programme = dossier / (nom + "." + a.extension)
        commande = [m.replace("{}", str(programme)) for m in shlex.split(a.commande, posix=os.name != "nt")]
    compile_dir = tempfile.TemporaryDirectory()
    if not a.commande and ext == "rs":
        binaire = str(Path(compile_dir.name) / "programme.exe")
        try:
            r = subprocess.run(["rustc", "--edition", "2021", str(programme), "-o", binaire],
                               capture_output=True, text=True, encoding="utf-8")
            commande = [binaire]
            if r.returncode != 0:
                message = next((x for x in r.stderr.splitlines() if x.startswith("error")), "erreur de compilation")
        except FileNotFoundError:
            message = "rustc est introuvable : installe Rust"
    if not a.commande and ext == "c":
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
                    text=True, encoding="utf-8", timeout=90 if commande[0] == "go" else 30,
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
            brut = utiles[0] if commande[0] == "java" and utiles else lignes[-1]
            if ext in ("ts", "tsx"):
                message = r.stderr.strip() + ("\n(as-tu lancé « npm ci » ?)" if "Cannot find" in r.stderr and "node:" in r.stderr else "")
                break
            if commande[0] == "node":
                brut = next((x for x in lignes if re.match(r"\w*Error", x)), brut)
            message = expliquer(brut, r.stderr, programme)
        elif obtenu != c["sortie"]:
            source = programme.read_text(encoding="utf-8", errors="replace") if programme.is_file() else ""
            message = comparer(c["entree"], c["sortie"], obtenu, source)
        if message:
            break
    compile_dir.cleanup()
    return message


dossier = racine / a.dossier / a.semaine


def essayer_etape(nom):
    """Projet complet : un serveur est démarré et interrogé ; renvoie le message d'échec."""
    try:
        r = subprocess.run(["node", "--no-warnings", str(racine / "outils" / "projet" / "essai.js"), nom[2:], str(dossier)],
                           capture_output=True, text=True, encoding="utf-8", timeout=60)
    except FileNotFoundError:
        return "node est introuvable : voir la page du projet"
    except subprocess.TimeoutExpired:
        return "le serveur ne répond pas (réponse oubliée ou boucle infinie ?)"
    message = r.stderr.strip()
    if "Cannot find module 'express'" in message or "Cannot find module 'jsdom'" in message:
        return "lance d'abord « npm ci » à la racine du parcours"
    return "" if r.returncode == 0 else (message.splitlines() or ["erreur"])[0]


if any(dossier.glob("*.html")):
    sys.exit("Ces exercices se vérifient dans la page du module (bouton « Vérifier ») : ils ont besoin d'un navigateur.")
for nom, cas in tous.items():
    if a.semaine == "projet":
        echec = essayer_etape(nom)
        reussis += not echec
        if not echec:
            reussites.append(nom)
        print(nom, "REUSSI" if not echec else "A REVOIR : " + echec)
        continue
    versions = [e for e in LANGAGES if (dossier / (nom + "." + e)).is_file()] or ["py"]
    if a.commande:
        versions = [a.extension]
    elif a.langage in versions:
        versions = [a.langage]
    # La version modifiée en dernier est essayée d'abord ; une seule réussite suffit
    versions.sort(key=lambda e: -(dossier / (nom + "." + e)).stat().st_mtime if (dossier / (nom + "." + e)).is_file() else 0)
    message = ""
    for rang, ext in enumerate(versions):
        echec = essayer(nom, cas, ext)
        if not echec:
            message = ""
            break
        if rang == 0:
            message = echec if len(versions) == 1 else f"(fichier {nom}.{ext}) {echec}"
    reussis += not message
    if not message:
        reussites.append(nom)
    print(nom, "REUSSI" if not message else "A REVOIR : " + message)
print(f"{reussis}/{len(tous)} exercices réussis")


def _k():
    a = [174, 12, 173, 185, 105, 82, 152, 186, 190, 86, 245, 158, 182, 130, 38, 227, 47, 136, 89, 61, 250, 87, 48, 217]
    b = [109, 144, 199, 191, 229, 149, 193, 209, 9, 112, 41, 6, 98, 169, 234, 123, 186, 147, 120, 26, 180, 41, 43, 36]
    return bytes(x ^ y for x, y in zip(a, reversed(b)))


def _sceau(texte):
    import base64, hashlib, hmac
    brut = texte.encode()
    mac = hmac.new(_k(), brut, hashlib.sha256).digest()[:10]
    flux = b"".join(hashlib.sha256(_k() + mac + bytes([i])).digest() for i in range(len(brut) // 32 + 1))
    corps = mac + bytes(x ^ y for x, y in zip(brut, flux))
    return "CDZ-" + base64.b32encode(corps).decode().rstrip("=")


if reussis and a.dossier == "exercices" and (a.semaine in ("objets", "passerelle") or a.semaine.startswith(("s", "final_", "pro", "ts", "react", "api", "algo", "graphes"))):
    import time
    masque = sum(1 << (int(n[2:]) - 1) for n in reussites)
    print()
    print("Code à coller sur la page de la semaine :")
    print(_sceau(f"{a.semaine}|{masque}|{len(tous)}|{int(time.time())}"))
sys.exit(0 if reussis == len(tous) else 1)
