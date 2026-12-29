"""Ajoute au site ce dont l'atelier a besoin : programmes de départ, tests et bibliothèques."""
import json, re, shutil, subprocess, sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
ROUES = ["friendly-traceback==0.7.61", "stack_data==0.6.3", "executing==2.3.0",
         "asttokens==3.0.2", "pure_eval==0.2.4"]
PYODIDE = ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json", "package.json"]


LANGAGES = {"py": "python", "js": "javascript", "ts": "typescript", "tsx": "tsx", "html": "html",
            "sql": "sql", "java": "java", "c": "c"}
NOMS = {"py": "Python", "js": "JavaScript", "ts": "TypeScript", "tsx": "React", "html": "HTML",
        "sql": "SQL", "java": "Java", "c": "C"}
COMMENTAIRE = re.compile(r"\s*(#(?!include)|//|--|<!--.*-->\s*$|/\*.*\*/\s*$)")


def programme(fichier):
    """Le programme de départ à montrer, ou rien s'il ne contient que des commentaires."""
    code = fichier.read_text(encoding="utf-8").rstrip()
    if not any(l.strip() and not COMMENTAIRE.match(l) for l in code.splitlines()):
        return ""
    cloture = "````" if "```" in code else "```"
    return f"{cloture}{LANGAGES[fichier.suffix[1:]]}\n{code}\n{cloture}\n\n"


def on_page_markdown(markdown, page, **kwargs):
    """Affiche le programme de départ sous chaque énoncé, pour le lire sans rien télécharger."""
    source = Path(page.file.src_uri)
    dossier = RACINE / "exercices" / source.stem
    if source.parent.name not in ("semaines", "modules") or not dossier.is_dir():
        return markdown
    morceaux = re.split(r"(?m)^(?=#{1,4} )", markdown)
    for i, morceau in enumerate(morceaux):
        titre = re.match(r"#{2,4} (?:Exercice (\d+)|Défi)", morceau)
        if not titre:
            continue
        trouves = [(f.suffix[1:], programme(f)) for f in sorted(dossier.glob(f"ex{titre[1]}.*" if titre[1] else "defi.*")) if f.suffix[1:] in LANGAGES]
        trouves = [(e, b) for e, b in trouves if b]
        # Quand un exercice propose plusieurs langages, on dit lequel est lequel
        blocs = "".join((f"En {NOMS[e]} :\n\n" if len(trouves) > 1 else "") + b for e, b in trouves)
        if not blocs:
            continue
        # Avant le corrigé replié, sinon à la fin de l'énoncé
        fin = re.search(r"(?m)^(\?\?\?|<details)", morceau)
        place = fin.start() if fin else len(morceau)
        morceaux[i] = morceau[:place].rstrip() + "\n\n**Le programme de départ :**\n\n" + blocs + morceau[place:]
    return "".join(morceaux)


def lexique():
    """Lit docs/lexique.md : une seule source pour la page et pour les bulles."""
    mondes, monde = {}, None
    for ligne in (RACINE / "docs" / "lexique.md").read_text(encoding="utf-8").splitlines():
        if ligne.startswith("## "):
            monde = ligne[3:].strip()
        entree = re.match(r"\| `([^`]+)` \| (.+) \|$", ligne)
        if entree and monde:
            mondes.setdefault(monde, {})[entree[1]] = entree[2]
    return mondes


def on_post_build(config):
    site = Path(config["site_dir"])
    exos = site / "exos"
    exos.mkdir(exist_ok=True)
    for tests in sorted((RACINE / "exercices").glob("*/tests.json")):
        dossier = tests.parent
        cas = json.loads(tests.read_text(encoding="utf-8"))
        exercices = {}
        for nom in cas:
            departs = {f.suffix[1:]: f.read_text(encoding="utf-8")
                       for ext in ("py", "js", "sql", "ts", "tsx", "html", "c", "java") for f in dossier.glob(f"{nom}.{ext}")}
            if departs:
                exercices[nom] = {"departs": departs, "cas": cas[nom]}
        if exercices:
            (exos / f"{dossier.name}.json").write_text(
                json.dumps({"total": len(cas), "exercices": exercices}, ensure_ascii=False), encoding="utf-8")
    (site / "lexique.json").write_text(json.dumps(lexique(), ensure_ascii=False), encoding="utf-8")
    shutil.copy(RACINE / "aide.py", site / "xtra" / "aide.py")

    vendor = site / "vendor"
    clang = RACINE / "node_modules" / "@yowasp" / "clang"
    if not clang.is_dir():
        raise SystemExit("Atelier : lance d'abord « npm ci ».")
    shutil.copytree(clang / "gen", vendor / "clang", dirs_exist_ok=True)
    java = RACINE / "node_modules" / "@live-codes" / "java-wasm"
    shutil.copytree(java / "dist", vendor / "java", dirs_exist_ok=True)
    for licence in ("LICENSE", "THIRD-PARTY-NOTICES.md"):
        shutil.copy(java / licence, vendor / "java" / licence)
    (vendor / "pyodide").mkdir(parents=True, exist_ok=True)
    source = RACINE / "node_modules" / "pyodide"
    if not source.is_dir():
        raise SystemExit("Atelier : lance d'abord « npm ci » puis « npm run editeur ».")
    for f in PYODIDE:
        shutil.copy(source / f, vendor / "pyodide" / f)
    roues = RACINE / ".roues"
    if len(list(roues.glob("*.whl"))) != len(ROUES):
        shutil.rmtree(roues, ignore_errors=True)
        subprocess.run([sys.executable, "-m", "pip", "download", "-q", "--no-deps", "-d", str(roues), *ROUES], check=True)
    shutil.copytree(roues, vendor / "roues", dirs_exist_ok=True)
    (vendor / "roues" / "liste.json").write_text(json.dumps(sorted(f.name for f in roues.glob("*.whl"))))
