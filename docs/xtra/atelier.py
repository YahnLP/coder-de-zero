# Exécute le code de l'apprenant dans le navigateur (Python via Pyodide).
import contextlib, hashlib, hmac, io, json, linecache, os, sqlite3, sys, tempfile, traceback

from aide import comparer, expliquer

PAS_MAX = 400


if not hasattr(hashlib, "pbkdf2_hmac"):  # absent de certaines versions dans le navigateur
    def _pbkdf2(nom, mot, sel, tours, taille=None):
        modele = hmac.new(mot, None, nom)

        def signer(x):
            h = modele.copy()
            h.update(x)
            return h.digest()

        taille, cle, bloc = taille or modele.digest_size, b"", 1
        while len(cle) < taille:
            u = signer(sel + bloc.to_bytes(4, "big"))
            total = int.from_bytes(u, "big")
            for _ in range(tours - 1):
                u = signer(u)
                total ^= int.from_bytes(u, "big")
            cle += total.to_bytes(modele.digest_size, "big")
            bloc += 1
        return cle[:taille]

    hashlib.pbkdf2_hmac = _pbkdf2


class _Stop(BaseException):
    pass


def _executer(source, nom, entree, traceur=None):
    """Lance le programme. Renvoie (sortie, exception ou None)."""
    sortie = io.StringIO()
    linecache.cache[nom] = (len(source), None, source.splitlines(True), nom)
    ancien, erreur = os.getcwd(), None
    stdin, sys.stdin = sys.stdin, io.StringIO(entree + "\n")
    with tempfile.TemporaryDirectory() as dossier:
        os.chdir(dossier)
        with open(nom, "w", encoding="utf-8") as f:
            f.write(source)
        chemin = os.path.join(dossier, nom)
        linecache.cache[chemin] = linecache.cache[nom]
        try:
            with contextlib.redirect_stdout(sortie):
                code = compile(source, chemin, "exec")
                if traceur:
                    sys.settrace(traceur(chemin, sortie))
                try:
                    exec(code, {"__name__": "__main__", "__file__": chemin})
                finally:
                    sys.settrace(None)
        except SystemExit as e:
            erreur = e if e.code not in (None, 0) else None
        except _Stop:
            pass
        except BaseException as e:
            erreur = e
        finally:
            sys.stdin = stdin
            os.chdir(ancien)
        detail = _expliquer(erreur, chemin, nom, source) if erreur else None
    return sortie.getvalue(), detail


def _expliquer(e, chemin, nom, source):
    brut = traceback.format_exception_only(type(e), e)[-1].strip()
    if isinstance(e, SyntaxError):
        ligne = e.lineno
    else:
        lignes = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == chemin]
        ligne = lignes[-1] if lignes else None
    pile = f'File "{nom}", line {ligne}' if ligne else ""
    court = expliquer(brut, pile, type("P", (), {"name": nom, "__str__": lambda s: chemin})())
    long = ""
    try:
        import friendly_traceback
        from friendly_traceback.core import FriendlyTraceback
        friendly_traceback.set_lang("fr")
        ft = FriendlyTraceback(type(e), e, e.__traceback__)
        ft.compile_info()
        long = "\n".join(ft.info[k].strip() for k in ("generic", "suggest", "cause") if ft.info.get(k))
        long = long.replace(chemin, nom)
    except Exception:
        pass
    return {"ligne": ligne, "court": court.replace(chemin, nom), "long": long}


def _sql(source, donnees):
    """Même règle que verifier.py : les données sont chargées, puis la requête est lancée."""
    base = sqlite3.connect(":memory:")
    base.executescript(donnees)
    return "\n".join("|".join(map(str, ligne)) for ligne in base.execute(source))


def verifier(source, nom, cas_json):
    for cas in json.loads(cas_json):
        if nom.endswith(".sql"):
            try:
                sortie, erreur = _sql(source, cas["entree"]), None
            except (sqlite3.Error, sqlite3.Warning) as e:
                sortie, erreur = "", {"ligne": None, "court": f"erreur SQL : {e}", "long": ""}
        else:
            sortie, erreur = _executer(source, nom, cas["entree"])
        if erreur:
            return json.dumps({"ok": False, **erreur, "saisie": cas["entree"]})
        if sortie.rstrip() != cas["sortie"]:
            texte = comparer(cas["entree"], cas["sortie"], sortie.rstrip(), source)
            return json.dumps({"ok": False, "court": texte, "long": "", "ligne": None})
    return json.dumps({"ok": True})


def pas_a_pas(source, nom, entree):
    pas = []

    def montrer(valeurs):
        r = {}
        for k, v in valeurs.items():
            if k.startswith("__") or type(v).__name__ in ("module", "function", "type"):
                continue
            r_objet = getattr(v, "__dict__", None)
            if type(v).__module__ == "__main__" and r_objet is not None:  # un objet : montrer ses données
                t = type(v).__name__ + "(" + ", ".join(f"{n}={x!r}" if not hasattr(x, "__dict__") else f"{n}={type(x).__name__}" for n, x in r_objet.items()) + ")"
            else:
                t = repr(v)
            r[k] = t if len(t) <= 80 else t[:77] + "..."
        return r

    def traceur(chemin, sortie):
        def local(cadre, evenement, arg):
            if evenement in ("line", "return"):
                piles, f = [], cadre
                while f and f.f_code.co_filename == chemin:
                    piles.append({"nom": "programme" if f.f_code.co_name == "<module>" else f.f_code.co_name,
                                  "variables": montrer(f.f_locals)})
                    f = f.f_back
                fin = evenement == "return" and cadre.f_code.co_name == "<module>"
                if evenement == "line" or fin:
                    pas.append({"ligne": None if fin else cadre.f_lineno, "piles": piles[::-1], "sortie": sortie.getvalue()})
                if len(pas) >= PAS_MAX:
                    raise _Stop
            return local

        def appel(cadre, evenement, arg):
            return local if cadre.f_code.co_filename == chemin else None

        return appel

    _, erreur = _executer(source, nom, entree, traceur)
    return json.dumps({"pas": pas, "erreur": erreur, "coupe": len(pas) >= PAS_MAX})
