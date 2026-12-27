"""Explications en français, partagées par verifier.py et par l'atelier en ligne."""
import re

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
