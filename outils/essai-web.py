"""Après « mkdocs build » : les corrigés web réussissent et les programmes de départ échouent (Chromium)."""
import functools, http.server, json, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

racine = Path(__file__).resolve().parent.parent


class Muet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


serveur = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Muet, directory=str(racine / "site")))
threading.Thread(target=serveur.serve_forever, daemon=True).start()
ko = n = 0
with sync_playwright() as p:
    page = p.chromium.launch().new_page(viewport={"width": 390, "height": 800})
    page.goto(f"http://127.0.0.1:{serveur.server_port}/modules/web/")
    page.add_script_tag(url="../../xtra/web-essai.js")
    for nom, cas in json.loads((racine / "exercices/web/tests.json").read_text(encoding="utf-8")).items():
        for dossier, attendu in (("corriges", True), ("exercices", False)):
            code = (racine / dossier / "web" / f"{nom}.html").read_text(encoding="utf-8")
            obtenus = []
            for c in cas:
                try:
                    obtenus.append(page.evaluate("([a, c]) => EssaiWeb.essayer(a, c, document.body)", [code, c]))
                except Exception as e:
                    obtenus.append(str(e).splitlines()[0])
            juste = obtenus == [c["sortie"] for c in cas]
            n += 1
            if juste != attendu:
                ko += 1
                print(dossier, nom, obtenus)
    # Java dans la page : quelques corrigés réussissent, les programmes de départ échouent
    page.goto(f"http://127.0.0.1:{serveur.server_port}/semaines/s17/")
    page.add_script_tag(url="../../xtra/java-essai.js")
    for dossier_s, nom in (("s17", "ex1"), ("s18", "ex1"), ("s20", "ex4"), ("s24", "ex3")):
        cas = json.loads((racine / "exercices" / dossier_s / "tests.json").read_text(encoding="utf-8"))[nom]
        for dossier, attendu in (("corriges", True), ("exercices", False)):
            code = (racine / dossier / dossier_s / f"{nom}.java").read_text(encoding="utf-8")
            r = page.evaluate("([a, c]) => EssaiJava.verifier(a, c, () => {})", [code, cas])
            n += 1
            if r["ok"] != attendu:
                ko += 1
                print(dossier, dossier_s, nom, r)
print(n, "essais web,", ko, "anomalies")
sys.exit(1 if ko else 0)
