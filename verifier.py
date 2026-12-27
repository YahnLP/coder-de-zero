"""Correcteur : python verifier.py s01 [--dossier corriges]"""
import argparse, json, os, re, shlex, subprocess, sys, tempfile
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

# Messages courants des langages, expliqués en français
AIDES = [
    ("IndentationError", "le décalage en début de ligne est incorrect"),
    ("TabError", "des tabulations et des espaces sont mélangés en début de ligne"),
    ("Non-UTF-8", "enregistre ton fichier en UTF-8 (réglage de ton éditeur)"),
    ("SyntaxError", "écriture non comprise : parenthèse, guillemet ou deux-points oublié ?"),
    ("NameError", "nom inconnu : faute de frappe, majuscule, ou guillemets oubliés autour d'un texte ?"),
    ("TypeError", "types incompatibles, par exemple un texte additionné à un nombre"),
    ("ValueError", "valeur impossible à convertir : la saisie est-elle bien un nombre ?"),
    ("IndexError", "place hors de la liste : on compte à partir de 0"),
    ("KeyError", "clé absente du dictionnaire"),
    ("ZeroDivisionError", "division par zéro : liste vide ?"),
    ("AttributeError", "cette valeur n'a pas cette méthode (ou elle vaut None)"),
    ("UnboundLocalError", "variable utilisée avant d'avoir reçu une valeur dans la fonction"),
    ("RecursionError", "la fonction s'appelle sans jamais s'arrêter"),
    ("ReferenceError", "nom inconnu : faute de frappe ou variable non déclarée ?"),
    ("cannot find symbol", "nom inconnu : faute de frappe ou variable non déclarée ?"),
    ("';' expected", "point-virgule oublié"),
    ("incompatible types", "le type de la valeur ne correspond pas à celui de la variable"),
]


def expliquer(erreur, sortie_erreur, programme):
    """Ajoute le numéro de ligne et une explication au message du langage."""
    trouve = re.findall(re.escape(programme.name) + r'(?:", line |:)(\d+)', sortie_erreur)
    ligne = f"ligne {trouve[-1]} : " if trouve else ""
    aide = next((f" -> {texte}" for mot, texte in AIDES if mot in erreur), "")
    erreur = erreur.replace(str(programme), programme.name)
    return ligne + erreur.strip() + aide


def comparer(entree, attendu, obtenu, source):
    """Présente l'écart entre le résultat attendu et le résultat obtenu."""
    def bloc(texte):
        return "\n".join("      |" + x + "|" for x in texte.split("\n")) if texte else "      (rien)"
    indice = ""
    if not obtenu:
        indice = "ton programme n'affiche rien : print oublié ?"
    elif obtenu.lower() == attendu.lower():
        indice = "seules les majuscules diffèrent."
    elif "".join(obtenu.split()) == "".join(attendu.split()):
        indice = "des espaces ou des retours à la ligne sont en trop ou manquent."
    elif re.search(r"input\(\s*[\"']", source):
        indice = "tu as mis un message dans input() : il s'affiche aussi. Écris input() sans rien dedans."
    elif re.sub(r"\.0\b", "", obtenu) == attendu:
        indice = "tu obtiens 4.0 au lieu de 4 : / donne un nombre à virgule, // un entier."
    saisie = "\n    saisie :\n" + bloc(entree) if entree else ""
    return (f"résultat différent (les barres | montrent le début et la fin de chaque ligne){saisie}"
            f"\n    attendu :\n{bloc(attendu)}\n    obtenu :\n{bloc(obtenu)}"
            + (f"\n    indice : {indice}" if indice else ""))


reussis = 0
reussites = []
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
    for extension, debut in (("go", ["go", "run"]), ("rb", ["ruby"]), ("php", ["php"])):
        if (dossier / (nom + "." + extension)).is_file():
            programme = dossier / (nom + "." + extension)
            commande = debut + [str(programme)]
    for extension in ("js", "java", "sql", "c", "rs"):
        if (dossier / (nom + "." + extension)).is_file():
            programme = dossier / (nom + "." + extension)
    if a.commande:
        programme = dossier / (nom + "." + a.extension)
        commande = [m.replace("{}", str(programme)) for m in shlex.split(a.commande, posix=os.name != "nt")]
    compile_dir = tempfile.TemporaryDirectory()
    if not a.commande and (dossier / (nom + ".rs")).is_file():
        binaire = str(Path(compile_dir.name) / "programme.exe")
        try:
            r = subprocess.run(["rustc", "--edition", "2021", str(programme), "-o", binaire],
                               capture_output=True, text=True, encoding="utf-8")
            commande = [binaire]
            if r.returncode != 0:
                message = next((x for x in r.stderr.splitlines() if x.startswith("error")), "erreur de compilation")
        except FileNotFoundError:
            message = "rustc est introuvable : installe Rust"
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
            if commande[0] == "node":
                brut = next((x for x in lignes if re.match(r"\w*Error", x)), brut)
            message = expliquer(brut, r.stderr, programme)
        elif obtenu != c["sortie"]:
            source = programme.read_text(encoding="utf-8", errors="replace") if programme.is_file() else ""
            message = comparer(c["entree"], c["sortie"], obtenu, source)
        if message:
            break
    compile_dir.cleanup()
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


if reussis and a.dossier == "exercices" and (a.semaine in ("objets", "passerelle") or a.semaine.startswith(("s", "final_"))):
    import time
    masque = sum(1 << (int(n[2:]) - 1) for n in reussites)
    print()
    print("Code à coller sur la page de la semaine :")
    print(_sceau(f"{a.semaine}|{masque}|{len(tous)}|{int(time.time())}"))
sys.exit(0 if reussis == len(tous) else 1)
