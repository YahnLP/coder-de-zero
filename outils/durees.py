"""Estime la durée du parcours à partir de son contenu réel, pour trois profils d'apprenants.

Les vitesses sont des HYPOTHÈSES, à remplacer par des mesures dès que des apprenants l'auront suivi.
"""
import re
from pathlib import Path

DOCS = Path(__file__).resolve().parent.parent / "docs"

# mots/min, relectures, min par exemple de code, min par exercice, heures par projet de fin de page,
# heures par semaine d'autonomie (31 à 38), heures de missions du génie, marge (blocages, révisions)
PROFILS = {
    "Débutant complet": (100, 1.5, 6, 30, 4.0, 11, 8, 1.25),
    "À l'aise avec l'informatique": (150, 1.2, 4, 18, 2.5, 8, 5, 1.15),
    "A déjà un peu programmé": (200, 1.0, 2, 10, 1.5, 6, 3, 1.10),
}


def semaines(a, b):
    return [f"semaines/s{i:02d}" for i in range(a, b + 1)]


ETAPES = [
    ("Bases avec Python (semaines 1 à 10)", semaines(1, 10)),
    ("Structures et algorithmes de base", ["modules/algo"]),
    ("Web avec JavaScript (11 à 16)", semaines(11, 16)),
    ("Java, SQL et objets (17 à 24)", semaines(17, 24) + ["modules/objets"]),
    ("Autres logiques (25 à 30)", semaines(25, 30)),
    ("Autonomie et projet (31 à 38)", semaines(31, 38)),
    ("Pratiques d'équipe", ["modules/pro1", "modules/pro2", "modules/pro3"]),
    ("Développement web avancé", [f"modules/{m}" for m in ("web", "ts", "react", "api", "projet")]),
]
FACULTATIF = [
    ("Arbres et graphes", ["modules/graphes"]),
]


def mesurer(page):
    texte = (DOCS / f"{page}.md").read_text(encoding="utf-8")
    texte = re.sub(r"<svg.*?</svg>|<details.*?</details>", "", texte, flags=re.S)
    exemples = len(re.findall(r"^```[a-z]", texte, re.M))
    prose = re.sub(r"<[^>]+>", "", re.sub(r"```.*?```", "", texte, flags=re.S))
    return (len(prose.split()), exemples, len(re.findall(r"^### Exercice", texte, re.M)),
            "## 4. Créer" in texte)


def heures(pages, profil):
    mpm, relire, min_ex, min_exo, h_projet, h_autonomie, _, marge = profil
    total = 0.0
    for page in pages:
        mots, exemples, exercices, projet = mesurer(page)
        lecture = mots * relire / mpm + exemples * min_ex + exercices * min_exo
        total += lecture / 60
        numero = re.search(r"s(\d\d)$", page)
        if numero and int(numero[1]) >= 31:
            total += h_autonomie
        elif projet:
            total += h_projet
    return total * marge


def arrondi(h):
    return int(5 * round(h / 5))


if __name__ == "__main__":
    print("| Étape | " + " | ".join(PROFILS) + " |")
    print("|---|" + "---|" * len(PROFILS))
    sommes = [float(p[6]) for p in PROFILS.values()]
    print("| Missions du génie et passerelle | " + " | ".join(f"{p[6]} h" for p in PROFILS.values()) + " |")
    for nom, pages in ETAPES:
        v = [heures(pages, p) for p in PROFILS.values()]
        sommes = [s + x for s, x in zip(sommes, v)]
        print(f"| {nom} | " + " | ".join(f"{arrondi(x)} h" for x in v) + " |")
    print("| **Parcours obligatoire** | " + " | ".join(f"**{arrondi(s)} h**" for s in sommes) + " |")
    for nom, pages in FACULTATIF:
        print(f"| {nom} (en plus) | " + " | ".join(f"{arrondi(heures(pages, p))} h" for p in PROFILS.values()) + " |")
    for rythme in (10, 5):
        print(f"| Durée à {rythme} h par semaine | " + " | ".join(f"{round(s / rythme / 4.3)} mois" for s in sommes) + " |")
