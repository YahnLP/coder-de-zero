"""Ajoute au site ce dont l'atelier a besoin : programmes de départ, tests et bibliothèques."""
import json, shutil, subprocess, sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
ROUES = ["friendly-traceback==0.7.61", "stack_data==0.6.3", "executing==2.3.0",
         "asttokens==3.0.2", "pure_eval==0.2.4"]
PYODIDE = ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json", "package.json"]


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
                       for ext in ("py", "js", "sql", "ts", "tsx", "html") for f in dossier.glob(f"{nom}.{ext}")}
            if departs:
                exercices[nom] = {"departs": departs, "cas": cas[nom]}
        if exercices:
            (exos / f"{dossier.name}.json").write_text(
                json.dumps({"total": len(cas), "exercices": exercices}, ensure_ascii=False), encoding="utf-8")
    shutil.copy(RACINE / "aide.py", site / "xtra" / "aide.py")

    vendor = site / "vendor"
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
