#!/usr/bin/env python3
"""Schémas du cours : une seule charte graphique, toutes les figures décrites ici.

    python3 outils/figures.py

Réécrit en place les blocs <figure class="graphe diagramme"> des leçons (SVG intégré,
titre numéroté et légende). L'ordre des descriptions suit l'ordre des figures dans la page.
"""
import html
import re
from pathlib import Path

DOCS = Path(__file__).resolve().parent.parent / "docs"
W = 360


def E(t):
    return html.escape(str(t), quote=True)


class Dessin:
    def __init__(self):
        self.fond, self.corps, self.bas = [], [], 0

    def _voit(self, y):
        self.bas = max(self.bas, y)

    def texte(self, x, y, t, classe="t", taille=None, large=None):
        mono = "mono" in classe
        defaut = {"petit": 14, "titre": 13}.get(classe.split()[0], 16)
        base = taille or defaut
        if large:
            base = min(base, round((large - 10) / (max(len(str(t)), 1) * (.61 if mono else .55)), 1))
        style = f' style="font-size:{base}px"' if base != defaut else ""
        self.corps.append(f'<text class="{classe}" x="{x:g}" y="{y:g}"{style}>{E(t)}</text>')
        self._voit(y + 6)

    def boite(self, x, y, w, h, texte="", genre="donnee", sous=None):
        r = h / 2 if genre == "question" else 9
        if genre != "exclu":
            self.corps.append(f'<rect class="ombre" x="{x:g}" y="{y + 3:g}" width="{w:g}" height="{h:g}" rx="{r:g}"/>')
        self.corps.append(f'<rect class="b {genre}" x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="{r:g}"/>')
        lignes = [l for l in str(texte).split("\n") if l.strip()]
        classe = "t mono" if genre == "code" else "t"
        cy = y + h / 2 - (len(lignes) - 1) * 9 - (7 if sous else 0)
        # Code sur plusieurs lignes : aligné à gauche, sinon l'indentation disparaît
        gauche = genre == "code" and len(lignes) > 1
        if gauche:
            taille = min(16, round((w - 16) / (max(len(l) for l in lignes) * .61), 1))
        for i, l in enumerate(lignes):
            ly = cy + i * 18 + 5
            if not gauche:
                self.texte(x + w / 2, ly, l, f"{classe} sur-{genre}", large=w)
                continue
            retrait = len(l) - len(l.lstrip(" "))
            if retrait:
                self.corps.append(f'<rect class="retrait" x="{x + 8:g}" y="{ly - 13:g}" '
                                  f'width="{retrait * .6 * taille:g}" height="17" rx="2"/>')
            self.texte(x + 8, ly, l.replace(" ", "\u00a0"), f"{classe} gauche sur-{genre}", taille=taille)
        if sous:
            self.texte(x + w / 2, y + h - 8, sous, f"petit sur-{genre}", large=w)
        self._voit(y + h + 5)

    def fleche(self, *pts, label=None, lx=None, ly=None, genre=""):
        (x1, y1), (x2, y2) = pts[-2], pts[-1]
        n = ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** .5 or 1
        ux, uy = (x2 - x1) / n, (y2 - y1) / n
        bx, by = x2 - 7 * ux, y2 - 7 * uy
        trait = "M" + "L".join(f"{x:g} {y:g}" for x, y in pts[:-1]) + f"L{bx:.1f} {by:.1f}"
        self.corps.append(f'<path class="f {genre}" d="{trait}"/>')
        self.corps.append(f'<path class="pointe {genre}" d="M{x2:g} {y2:g}L{bx - 4.5 * uy:.1f} {by + 4.5 * ux:.1f}'
                          f'L{bx + 4.5 * uy:.1f} {by - 4.5 * ux:.1f}Z"/>')
        for _, y in pts:
            self._voit(y + 4)
        if label:
            self.texte((pts[0][0] + x2) / 2 if lx is None else lx, (pts[0][1] + y2) / 2 - 6 if ly is None else ly,
                       label, "petit accent")

    def trait(self, x1, y1, x2, y2, classe="lien"):
        self.fond.append(f'<path class="{classe}" d="M{x1:g} {y1:g}L{x2:g} {y2:g}"/>')
        self._voit(max(y1, y2) + 4)

    def rond(self, x, y, t, genre="donnee", r=19):
        self.corps.append(f'<circle class="ombre" cx="{x:g}" cy="{y + 3:g}" r="{r}"/>'
                          f'<circle class="b {genre}" cx="{x:g}" cy="{y:g}" r="{r}"/>')
        self.texte(x, y + 5, t, f"t gras sur-{genre}")
        self._voit(y + r + 5)

    def numero(self, x, y, n):
        self.corps.append(f'<circle class="numero" cx="{x:g}" cy="{y:g}" r="10"/>')
        self.texte(x, y + 4, n, "petit sur-numero", taille=12)

    def cases(self, x, y, valeurs, w=48, genres=None, indices=True, h=42):
        for i, v in enumerate(valeurs):
            cx = x + i * (w + 4)
            self.boite(cx, y, w, h, v, (genres or {}).get(i, "donnee"))
            if indices:
                self.texte(cx + w / 2, y + h + 17, i, "petit mono")

    def svg(self, label):
        return (f'<svg viewBox="0 0 {W} {self.bas + 6:g}" role="img" aria-label="{E(label)}">\n'
                + "".join(self.fond) + "".join(self.corps) + "\n</svg>")


# ---------------------------------------------------------------- mises en page
# Un nœud s'écrit (texte, genre) ou (texte, genre, sous-titre) ; un texte seul est une donnée.

def n3(v):
    v = (v,) if isinstance(v, str) else v
    return (v + ("donnee", None))[:3] if len(v) == 1 else (v + (None,))[:3]


def chaine(*noeuds, liens=None, numeros=False, note=None, h=52):
    def f(d):
        k = len(noeuds)
        jeu = 46 if liens and any(liens) else 22
        w = (W - 8 - (k - 1) * jeu) / k
        y = 14 if numeros else 6
        for i, noeud in enumerate(noeuds):
            t, g, s = n3(noeud)
            x = 4 + i * (w + jeu)
            d.boite(x, y, w, h, t, g, s)
            if numeros:
                d.numero(x + 12, y, i + 1)
            if i < k - 1:
                d.fleche((x + w + 2, y + h / 2), (x + w + jeu - 2, y + h / 2),
                         label=(liens or [None] * k)[i], ly=y + h / 2 - 9)
        if note:
            d.texte(W / 2, y + h + 26, note, "petit", large=W)
    return f


def paires(*lignes, entetes=None):
    """Lignes (gauche, droite, étiquette) : avant → après."""
    def f(d):
        y = 4
        if entetes:
            d.texte(80, 14, entetes[0], "titre")
            d.texte(280, 14, entetes[1], "titre")
            y = 24
        for g, dr, *lab in lignes:
            tg, gg, sg = n3(g)
            td, gd, sd = n3(dr)
            d.boite(4, y, 152, 48, tg, gg, sg)
            d.boite(204, y, 152, 48, td, gd, sd)
            d.fleche((160, y + 24), (200, y + 24), label=lab[0] if lab else None, ly=y + 16)
            y += 62
    return f


def arbre(racine, gauche, droite, liens=(None, None), monte=False):
    def f(d):
        t, g, s = n3(racine)
        d.boite(95, 4, 170, 46, t, g, s)
        for i, (noeud, x) in enumerate(((gauche, 8), (droite, 196))):
            t, g, s = n3(noeud)
            d.boite(x, 106, 156, 46, t, g, s)
            haut, bas = (215 if i else 145, 53), (x + 78, 103)
            if monte:
                haut, bas = bas, haut
            d.fleche(haut, bas, label=liens[i], lx=(318 if i else 42), ly=80)
    return f


def contient(titre, *dedans, cote=False):
    def f(d):
        h = 100 if cote else 46 + 52 * len(dedans)
        d.corps.append(f'<rect class="cadre" x="6" y="6" width="348" height="{h}" rx="14"/>')
        d.texte(W / 2, 30, titre, "t gras")
        d._voit(h + 6)
        for i, noeud in enumerate(dedans):
            t, g, s = n3(noeud)
            if cote:
                w = (324 - 12 * (len(dedans) - 1)) / len(dedans)
                d.boite(18 + i * (w + 12), 46, w, 46, t, g, s)
            else:
                d.boite(26, 44 + i * 52, 308, 40, t, g, s)
    return f


def seuil(gauche, droite, valeurs, limite):
    def f(d):
        d.corps.append('<rect class="b action" x="10" y="14" width="168" height="40" rx="9"/>'
                       '<rect class="b question" x="182" y="14" width="168" height="40" rx="9"/>')
        d.texte(94, 39, gauche, "t gras sur-action")
        d.texte(266, 39, droite, "t gras sur-question")
        d.fleche((10, 82), (352, 82))
        for x, v in zip((94, 180, 266), valeurs):
            d.rond(x, 82, v, "erreur" if v == limite else "neutre", r=16)
        d.texte(180, 122, f"la limite {limite} : à tester en priorité", "petit accent")
    return f


def variable(nom, valeur):
    def f(d):
        d.boite(110, 30, 140, 66, valeur, "donnee")
        d.corps.append('<rect class="etiquette" x="145" y="17" width="70" height="24" rx="12"/>')
        d.texte(180, 34, nom, "t mono sur-etiquette")
        d.texte(50, 22, "le nom", "petit accent")
        d.texte(50, 37, "(l'étiquette)", "petit")
        d.texte(312, 58, "la valeur", "petit accent")
        d.texte(312, 73, "(le contenu)", "petit")
        d.fleche((92, 28), (142, 29))
        d.fleche((272, 66), (254, 66))
    return f


def pluie(d):
    d.boite(110, 4, 140, 42, "pluie ?", "question")
    d.fleche((150, 48), (84, 92), label="oui", lx=92, ly=62)
    d.boite(14, 94, 140, 42, "prendre le\nparapluie", "action")
    d.fleche((214, 48), (268, 92), (268, 174), (238, 174), label="non", lx=286, ly=100)
    d.fleche((84, 141), (84, 174), (122, 174))
    d.boite(126, 154, 108, 40, "je sors", "sortie")


def cascade(d):
    for i, (q, r) in enumerate((("n > 10 ?", "afficher A"), ("n > 5 ?", "afficher B"), ("sinon", "afficher C"))):
        y = 6 + i * 70
        d.boite(14, y, 140, 42, q, "question" if i < 2 else "neutre")
        d.boite(222, y, 124, 42, r, "sortie")
        d.fleche((158, y + 21), (218, y + 21), label="oui" if i < 2 else None, ly=y + 14)
        if i < 2:
            d.fleche((84, y + 46), (84, y + 68), label="non", lx=106, ly=y + 61)


def exclu(d):
    d.cases(52, 20, ["1", "2", "3", "4"], w=62, genres={3: "exclu"}, indices=False)
    d.texte(148, 86, "produits par range(1, 4)", "petit accent")
    d.texte(278, 86, "exclu", "petit alerte")


def tant_que(d):
    d.boite(105, 6, 150, 44, "n > 0 ?", "question")
    d.fleche((180, 53), (180, 90), label="oui", lx=202, ly=76)
    d.boite(105, 92, 150, 44, "n = n - 1", "code")
    d.fleche((101, 114), (40, 114), (40, 28), (101, 28))
    d.texte(58, 76, "retour", "petit accent")
    d.fleche((259, 28), (290, 28), label="non", ly=20)
    d.boite(294, 9, 60, 38, "fin", "neutre")


def appel(d):
    d.boite(4, 34, 98, 48, "double(4)", "code", "l'appel")
    d.boite(176, 8, 180, 96, 'def double(n):\n    return n * 2', "code", "la définition")
    d.fleche((106, 49), (172, 49), label="4", ly=41)
    d.fleche((172, 70), (106, 70), label="8", ly=88)
    d.texte(262, 124, "zone claire : 4 espaces", "petit accent")


def familles(d):
    d.boite(90, 4, 180, 50, "Sous-programme", "donnee", "le mot général")
    d.boite(6, 108, 164, 66, "Procédure", "action", "elle agit")
    d.boite(190, 108, 164, 66, "Fonction", "sortie", "elle renvoie")
    d.fleche((150, 58), (88, 104))
    d.fleche((210, 58), (272, 104))
    d.texte(88, 196, "affiche, enregistre", "petit")
    d.texte(272, 196, "return un résultat", "petit mono")


def fonction(d):
    d.boite(6, 34, 60, 48, "4", "donnee")
    d.boite(118, 18, 124, 80, "double(n)", "action", "return n * 2")
    d.boite(294, 34, 60, 48, "8", "sortie")
    d.fleche((70, 58), (114, 58))
    d.fleche((246, 58), (290, 58))
    for x, t in ((36, "entrée"), (180, "fonction"), (324, "sortie")):
        d.texte(x, 122, t, "petit accent")


def portee(d):
    for x, titre, v in ((6, "dehors", "x = 1"), (188, "dans l'appel", "x = 9")):
        d.corps.append(f'<rect class="cadre" x="{x}" y="6" width="166" height="98" rx="14"/>')
        d.texte(x + 83, 30, titre, "titre")
        d.boite(x + 30, 46, 106, 42, v, "donnee")
    d.texte(180, 126, "deux boîtes distinctes, malgré le même nom", "petit")


def liste_noms(d):
    d.cases(20, 6, ['"kiwi"', '"figue"', '"poire"'], w=104)
    d.texte(180, 92, "indice : la place, comptée à partir de 0", "petit accent")


def ajout(d):
    d.texte(180, 14, "avant", "titre")
    d.cases(128, 22, ["1", "2"])
    d.fleche((180, 92), (180, 118), label="append(7)", lx=226, ly=110)
    d.cases(102, 122, ["1", "2", "7"], genres={2: "sortie"})


def parcours(d):
    for i, v in enumerate(("12", "8", "15")):
        x = 64 + i * 80
        d.numero(x + 36, 14, i + 1)
        d.fleche((x + 36, 27), (x + 36, 50))
        d.boite(x, 54, 72, 46, v, "donnee")
    d.texte(180, 126, "à chaque tour, n prend la valeur suivante", "petit accent")


def alias(d):
    d.boite(6, 6, 64, 40, "a", "etiquette")
    d.boite(6, 76, 64, 40, "b", "etiquette")
    d.cases(230, 40, ["1", "2"], w=58, indices=False)
    d.fleche((74, 28), (224, 52))
    d.fleche((74, 96), (224, 70))
    d.texte(260, 108, "une seule liste", "petit accent")


def dico(d):
    d.texte(80, 14, "clé", "titre")
    d.texte(280, 14, "valeur", "titre")
    for i, (k, v) in enumerate((('"Ada"', "36"), ('"Bob"', "20"))):
        y = 24 + i * 58
        d.boite(24, y, 112, 44, k, "etiquette")
        d.boite(224, y, 112, 44, v, "donnee")
        d.fleche((140, y + 22), (220, y + 22))


def remplace(d):
    d.boite(4, 6, 130, 46, "a : 1", "neutre", "avant")
    d.boite(214, 6, 142, 46, "a : 2", "donnee", "remplacée")
    d.fleche((138, 29), (210, 29), label="a = 2", ly=21)
    d.boite(4, 70, 130, 46, "pas de b", "exclu")
    d.boite(214, 70, 142, 46, "b : 3", "sortie", "ajoutée")
    d.fleche((138, 93), (210, 93), label="b = 3", ly=85)


def comparer(d):
    d.boite(8, 6, 136, 52, "6", "donnee", "obtenu")
    d.boite(216, 6, 136, 52, "6", "neutre", "attendu")
    d.boite(152, 12, 56, 40, "= ?", "question")
    d.fleche((165, 56), (100, 100), label="oui", lx=112, ly=74)
    d.fleche((195, 56), (260, 100), label="non", lx=248, ly=74)
    d.boite(24, 104, 144, 42, "on continue", "sortie")
    d.boite(192, 104, 144, 42, "on cherche", "erreur")


def boucle(d):
    pos = ((6, 16), (130, 16), (254, 16), (192, 108), (68, 108))
    for i, ((x, y), t) in enumerate(zip(pos, ("attendre", "observer", "localiser", "changer\nune chose", "retester"))):
        d.boite(x, y, 100, 52, t, "question" if i == 3 else "action")
        d.numero(x + 14, y, i + 1)
    d.fleche((108, 42), (127, 42))
    d.fleche((232, 42), (251, 42))
    d.fleche((304, 74), (304, 134), (296, 134))
    d.fleche((189, 134), (171, 134))


def coupe(d):
    d.boite(60, 4, 240, 46, '"ajouter du pain"', "donnee", "la ligne tapée")
    d.fleche((140, 53), (90, 100), label="avant l'espace", lx=60, ly=76)
    d.fleche((220, 53), (270, 100), label="après", lx=278, ly=76)
    d.boite(20, 104, 140, 48, "ajouter", "action", "la commande")
    d.boite(200, 104, 140, 48, "du pain", "donnee", "la donnée")


def places(d):
    for i in (0, 1):
        x = 130 + i * 112
        d.boite(x, 6, 100, 42, i + 1, "sortie")
        d.fleche((x + 50, 52), (x + 50, 78))
        d.boite(x, 82, 100, 42, f"place {i}", "donnee")
    d.texte(58, 32, "affiché", "titre")
    d.texte(58, 108, "en mémoire", "titre")


def objet(d):
    d.corps.append('<rect class="cadre" x="60" y="8" width="240" height="122" rx="14"/>')
    d.texte(180, 32, "eleve", "t gras mono")
    d._voit(136)
    for i, (k, v) in enumerate((("nom", '"Ada"'), ("note", "15"))):
        y = 46 + i * 42
        d.boite(76, y, 88, 32, k, "etiquette")
        d.boite(172, y, 112, 32, v, "donnee")


def transforme(d):
    d.cases(106, 6, ["3", "8", "5"], w=46, indices=False, h=38)
    d.fleche((180, 50), (180, 78), label="filter : garde les > 3", lx=264, ly=68)
    d.cases(131, 82, ["8", "5"], w=46, indices=False, h=38)
    d.fleche((180, 126), (180, 154), label="map : × 10", lx=232, ly=144)
    d.cases(131, 158, ["80", "50"], w=46, indices=False, h=38, genres={0: "sortie", 1: "sortie"})


def page_web(d):
    d.boite(6, 8, 130, 50, "HTML", "donnee", "la structure")
    d.boite(6, 76, 130, 50, "CSS", "action", "l'apparence")
    d.boite(236, 38, 118, 58, "la page", "sortie", "à l'écran")
    d.fleche((140, 33), (232, 56))
    d.fleche((140, 101), (232, 78))


def aller_retour(a, b, aller, retour, ga="action", gb="neutre"):
    def f(d):
        d.boite(4, 14, 108, 76, a[0], ga, a[1])
        d.boite(248, 14, 108, 76, b[0], gb, b[1])
        d.fleche((116, 36), (244, 36), label=aller, ly=28)
        d.fleche((244, 70), (116, 70), label=retour, ly=88)
    return f


def trois_acteurs(d):
    d.boite(4, 14, 96, 70, "client", "action", "téléphone")
    d.boite(146, 14, 96, 70, "serveur", "neutre", "ton API")
    d.boite(288, 14, 68, 70, "base", "donnee", "données")
    d.fleche((104, 36), (142, 36))
    d.fleche((142, 64), (104, 64))
    d.fleche((246, 36), (284, 36))
    d.fleche((284, 64), (246, 64))
    d.texte(123, 104, "requête puis réponse", "petit accent")


def splice(d):
    d.cases(106, 6, ["a", "b", "c"], genres={1: "erreur"})
    d.fleche((180, 76), (180, 104), label="splice(1, 1)", lx=236, ly=94)
    d.cases(132, 108, ["a", "c"])


def interface(d):
    d.boite(95, 4, 170, 46, "Salut : dire()", "question", "l'interface : la promesse")
    for x, t, x2 in ((8, "Poli", 145), (196, "Bref", 215)):
        d.boite(x, 106, 156, 46, t, "donnee", "classe")
        d.fleche((x + 78, 103), (x2, 53))
    d.texte(180, 86, "respectent", "petit accent")


def deux_cases(d):
    d.cases(108, 8, ['"a"', '"b"'], w=70)
    d.texte(180, 94, "taille 2, indices 0 et 1", "petit accent")


def table(d):
    d.corps.append('<rect class="cadre" x="10" y="6" width="340" height="140" rx="12"/>'
                   '<path class="entete" d="M10 40V18a12 12 0 0 1 12-12H338a12 12 0 0 1 12 12V40Z"/>')
    d.texte(64, 28, "numero", "t gras mono sur-numero")
    d.texte(232, 28, "titre", "t gras mono sur-numero")
    for i, (n, t) in enumerate((("7", "Le Petit Prince"), ("8", "Le Petit Prince"), ("12", "Les Misérables"))):
        y = 40 + i * 35
        d.texte(64, y + 23, n, "t mono")
        d.texte(232, y + 23, t)
        if i:
            d.trait(10, y, 350, y, "filet")
    d.trait(118, 40, 118, 146, "filet")
    d._voit(148)


def groupes(d):
    for i, t in enumerate(("Ada, Dune", "Ada, Emma", "Bob, Dune")):
        d.boite(6, 6 + i * 50, 132, 38, t, "donnee" if i < 2 else "action")
    d.fleche((142, 25), (222, 50))
    d.fleche((142, 75), (222, 56))
    d.fleche((142, 125), (222, 125))
    d.boite(226, 32, 128, 42, "Ada : 2", "donnee")
    d.boite(226, 104, 128, 42, "Bob : 1", "action")


def pointeur(d):
    d.boite(20, 24, 120, 50, "0x7ffd", "etiquette", "une adresse")
    d.boite(236, 24, 100, 50, "5", "donnee", "la valeur")
    d.fleche((144, 49), (232, 49), label="pointe vers", ly=41)
    d.texte(80, 16, "p", "t gras mono")
    d.texte(286, 16, "x", "t gras mono")


def tableau_fixe(d):
    d.cases(84, 6, ["4", "7", "9"], w=62)
    d.texte(180, 92, "taille fixée à 3 : pas de place 3", "petit alerte")


def moities(d):
    for i, (t, w) in enumerate((("1 000 éléments", 348), ("500", 172), ("250", 84), ("125", 40))):
        y = 6 + i * 46
        d.boite(6, y, w, 34, t, "donnee")
        if i:
            d.boite(10 + w, y, w - 4, 34, "écarté" if w > 60 else "", "exclu")
    d.texte(180, 206, "environ 10 essais suffisent pour 1 000 éléments", "petit accent")


def milieu(d):
    v = ["2", "5", "8", "12", "16", "23", "38"]
    d.cases(6, 20, v, w=46, genres={0: "exclu", 1: "exclu", 2: "exclu", 3: "question", 5: "sortie"})
    d.texte(181, 13, "milieu", "petit accent")
    d.texte(81, 13, "écartées", "petit")
    d.texte(280, 13, "moitié gardée", "petit")
    d.texte(180, 106, "on cherche 23 ; 12 est trop petit, on va à droite", "petit", large=W)


# Enseignes dessinées (et non des caractères, que certains téléphones changent en emoji), sur 24 x 24
ENSEIGNES = {
    "coeur": "M12 21C6 16 2 12.5 2 8.5C2 5.4 4.4 3 7.3 3C9.3 3 11 4.1 12 5.8C13 4.1 14.7 3 16.7 3C19.6 3 22 5.4 22 8.5C22 12.500 18 16 12 21Z",
    "carreau": "M12 2L20 12L12 22L4 12Z",
    "pique": "M12 2C16 7 21 9.500 21 14C21 16.500 19 18.500 16.500 18.500C15 18.500 13.700 17.800 13 16.800L14.500 22H9.500L11 16.800C10.300 17.800 9 18.500 7.500 18.500C5 18.500 3 16.500 3 14C3 9.500 8 7 12 2Z",
    "trefle": "M12 2a4.500 4.500 0 0 1 3.600 7.200a4.500 4.500 0 1 1-2.400 7.600L14.500 22H9.500L10.800 16.800a4.500 4.500 0 1 1-2.400-7.600A4.500 4.500 0 0 1 12 2Z",
}


def carte(d, x, y, valeur, enseigne, etat=""):
    """Une carte à jouer : toujours blanche, même en mode sombre."""
    encre = "#be123c" if enseigne in ("coeur", "carreau") else "#1e1b2e"
    bord, epaisseur = {"triee": ("#15803d", 3), "bouge": ("#b45309", 3)}.get(etat, ("#8b8798", 1.2))
    d.corps.append(f'<rect class="ombre" x="{x:g}" y="{y + 3:g}" width="42" height="58" rx="6"/>'
                   f'<rect x="{x:g}" y="{y:g}" width="42" height="58" rx="6" fill="#ffffff" stroke="{bord}" stroke-width="{epaisseur}"/>'
                   f'<text x="{x + 12:g}" y="{y + 19:g}" style="fill:{encre};font-size:17px;font-weight:700">{valeur}</text>'
                   f'<path transform="translate({x + 11:g} {y + 25:g}) scale(1.15)" fill="{encre}" d="{ENSEIGNES[enseigne]}"/>')
    d._voit(y + 66)


JEU = {5: "coeur", 2: "pique", 9: "carreau", 1: "trefle"}


def rangees(lignes, legende):
    """Rangées (titre, paquets, triées, déplacées, note) : des cartes en un ou plusieurs paquets."""
    def f(d):
        for r, (titre, paquets, triees, bouge, note) in enumerate(lignes):
            y = 22 + r * 90
            x, rang = 8, 0
            d.texte(98, y - 8, titre, "titre")
            for paquet in paquets:
                for c in paquet:
                    valeur, enseigne = c if isinstance(c, tuple) else (c, JEU[c])
                    carte(d, x, y, valeur, enseigne, "bouge" if rang in bouge else "triee" if rang in triees else "")
                    x, rang = x + 46, rang + 1
                x += 12
            for k, ligne in enumerate(note.split("\n")):
                d.texte(296, y + 26 + k * 18, ligne, "petit")
        d.texte(180, 22 + len(lignes) * 90, legende, "petit accent")
    return f


tri_cartes = rangees((
    ("départ", [[5, 2, 9, 1]], (), (), "rien n'est\ntrié"),
    ("passage 1", [[1, 2, 9, 5]], (), (0, 3), "1 et 5\néchangés"),
    ("passage 2", [[1, 2, 9, 5]], (0, 1), (), "2 est déjà\nà sa place"),
    ("passage 3", [[1, 2, 5, 9]], (0, 1), (2, 3), "5 et 9\néchangés"),
), "vert : trié ; orange : vient d'être échangé")
tri_insertion = rangees((
    ("départ", [[5], [2, 9, 1]], (0,), (), "5 seul est\nrangé"),
    ("on glisse 2", [[2, 5], [9, 1]], (1,), (0,), "2 passe\navant 5"),
    ("on glisse 9", [[2, 5, 9], [1]], (0, 1), (2,), "9 reste\nen place"),
    ("on glisse 1", [[1, 2, 5, 9]], (1, 2, 3), (0,), "1 passe\nen tête"),
), "vert : rangé ; orange : carte glissée")
tri_bulles = rangees((
    ("départ", [[5, 2, 9, 1]], (), (), "on compare\nles voisines"),
    ("passage 1", [[2, 5, 1, 9]], (3,), (), "9 est arrivé\nau bout"),
    ("passage 2", [[2, 1, 5, 9]], (2, 3), (), "5 est à\nsa place"),
    ("passage 3", [[1, 2, 5, 9]], (0, 1, 2, 3), (), "tout est\ntrié"),
), "vert : place définitive")
tri_fusion = rangees((
    ("départ", [[5, 2, 9, 1]], (), (), ""),
    ("on coupe", [[5, 2], [9, 1]], (), (), "deux\nmoitiés"),
    ("on coupe encore", [[5], [2], [9], [1]], (), (), "cartes\nseules"),
    ("on fusionne", [[2, 5], [1, 9]], (), (), "paires\ntriées"),
    ("on fusionne", [[1, 2, 5, 9]], (0, 1, 2, 3), (), "tout est\ntrié"),
), "couper, puis réunir dans l'ordre")
tri_rapide = rangees((
    ("départ", [[5, 2, 9, 1]], (), (0,), "pivot : 5"),
    ("on répartit", [[2, 1], [5], [9]], (2, 3), (), "petits, 5,\ngrands"),
    ("pivot : 2", [[1], [2], [5], [9]], (0, 1, 2, 3), (), "tout est\ntrié"),
), "orange : pivot ; vert : place définitive")
tri_cle = rangees((
    ("départ", [[(9, "coeur"), (5, "pique"), (1, "coeur"), (2, "pique")]], (), (), "en désordre"),
    ("par valeur", [[(1, "coeur"), (2, "pique"), (5, "pique"), (9, "coeur")]], (), (), "clé :\nvaleur"),
    ("par enseigne", [[(2, "pique"), (5, "pique"), (1, "coeur"), (9, "coeur")]], (), (), "clé :\nenseigne,\nvaleur"),
), "la clé décide de l'ordre")


def insertion_maillon(d):
    d.boite(14, 14, 76, 46, "12")
    d.boite(270, 14, 76, 46, "7")
    d.boite(142, 100, 76, 46, "9", "action", "nouveau")
    d.fleche((94, 37), (266, 37), label="ancien lien, remplacé", ly=28)
    d.fleche((52, 64), (52, 123), (138, 123), label="2", lx=38, ly=96)
    d.fleche((222, 123), (308, 123), (308, 65), label="1", lx=322, ly=96)


def pile(d):
    for i, (t, g) in enumerate((("C", "question"), ("B", "donnee"), ("A", "donnee"))):
        d.boite(112, 34 + i * 46, 136, 38, t, g)
    d.fleche((80, 6), (80, 40), (108, 48), label="empiler", lx=44, ly=22)
    d.fleche((252, 48), (290, 40), (290, 6), label="dépiler", lx=322, ly=22)
    d.texte(314, 56, "le dernier", "petit accent")
    d.texte(314, 70, "arrivé", "petit accent")
    d.trait(96, 174, 264, 174, "socle")


def noeuds(d, pos, liens, genres={}):
    for a, b in liens:
        d.trait(*pos[a], *pos[b])
    for nom, (x, y) in pos.items():
        if len(nom) > 2:
            d.boite(x - 36, y - 17, 72, 34, nom, genres.get(nom, "donnee"))
        else:
            d.rond(x, y, nom, genres.get(nom, "donnee"))


def dossiers(d):
    pos = {"racine": (180, 24), "photos": (100, 90), "notes": (262, 90), "été": (54, 156), "hiver": (146, 156)}
    noeuds(d, pos, [("racine", "photos"), ("racine", "notes"), ("photos", "été"), ("photos", "hiver")],
           {"racine": "question", "été": "sortie", "hiver": "sortie", "notes": "sortie"})
    d.texte(278, 30, "racine : en haut", "petit accent")
    d.texte(276, 160, "en vert : feuilles", "petit accent")


def abr(d):
    pos = {"8": (180, 26), "3": (100, 90), "10": (260, 90), "1": (56, 154), "6": (144, 154)}
    noeuds(d, pos, [("8", "3"), ("8", "10"), ("3", "1"), ("3", "6")], {"8": "question"})
    d.texte(96, 40, "plus petit", "petit accent")
    d.texte(266, 40, "plus grand", "petit accent")


def reseau(d):
    pos = {"A": (40, 76), "B": (126, 28), "C": (126, 124), "D": (214, 76), "E": (320, 76)}
    noeuds(d, pos, [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E")], {"D": "question"})
    d.texte(266, 66, "arête", "petit accent")
    d.texte(276, 122, "D a trois voisins", "petit accent")


def animaux(d):
    d.boite(95, 4, 170, 46, "Animal", "question", "classe mère")
    for x, t, x2 in ((8, "Chien", 145), (196, "Chat", 215)):
        d.boite(x, 106, 156, 46, t, "donnee", "classe fille")
        d.fleche((x + 78, 103), (x2, 53))
    d.texte(180, 86, "est un", "petit accent")


# ---------------------------------------------------------------- les figures, page par page
# (titre, légende, dessin)
C, S, A, Q, X, N = "code", "sortie", "action", "question", "erreur", "neutre"

FIGURES = {
"semaines/s01": [
 ("La séquence", "La machine exécute les ordres un par un, de haut en bas.", chaine(("ordre 1", A), ("ordre 2", A), ("ordre 3", A), numeros=True)),
 ("Du code à l'écran", "Les guillemets délimitent le texte ; ils ne s'affichent pas.", paires((('print("Bonjour")', C), ("Bonjour", S)), entetes=("le code", "l'écran"))),
 ("Calcul ou texte ?", "Sans guillemets, Python calcule. Avec, il recopie.", paires((("print(2 + 3)", C), ("5", S)), (('print("2 + 3")', C), ("2 + 3", S)), entetes=("le code", "l'écran"))),
],
"semaines/s02": [
 ("La variable", "Une variable est un nom posé sur une valeur.", variable("age", "20")),
 ("Réaffecter", "Python calcule d'abord à droite du signe =, puis range le résultat.", chaine(("n = 10", N, "avant"), ("10 + 2", A, "calcul"), ("n = 12", "donnee", "après"), numeros=True)),
 ("La saisie", "Ce qui est tapé au clavier est rangé dans la variable.", chaine(("clavier", N), ('"Ada"', "donnee", "le texte tapé"), ("nom", "etiquette", "la variable"))),
 ("Le signe + et les types", "Le même signe colle des textes et additionne des nombres.", paires((('"2" + "3"', C), ('"23"', "donnee", "texte")), (("2 + 3", C), ("5", S, "nombre")))),
],
"semaines/s03": [
 ("La condition", "Le bloc indenté n'est exécuté que si la réponse est oui.", pluie),
 ("if, elif, else", "Les tests sont faits dans l'ordre : le premier vrai gagne.", cascade),
 ("Les valeurs limites", "Les erreurs se cachent au bord : teste 17, 18 et 19.", seuil("mineur", "majeur", (17, 18, 19), 18)),
],
"semaines/s04": [
 ("La boucle for", "range(3) provoque trois tours.", chaine(("i = 0", A, "tour 1"), ("i = 1", A, "tour 2"), ("i = 2", A, "tour 3"))),
 ("La borne de fin", "La valeur de fin n'est jamais produite.", exclu),
 ("La boucle while", "La boucle recommence tant que la condition reste vraie.", tant_que),
 ("L'accumulateur", "Le total garde en mémoire le travail des tours précédents.", chaine("0", "1", "3", ("6", S), liens=["+1", "+2", "+3"])),
],
"semaines/s05": [
 ("La fonction, une machine", "Elle reçoit une valeur et renvoie un résultat.", fonction),
 ("Définir et appeler", "Définir décrit le travail ; appeler l'exécute et récupère le résultat.", appel),
 ("Les paramètres", "Les valeurs de l'appel prennent les noms des paramètres.", paires((("(3, 4)", "donnee", "les valeurs"), ("calculer_aire", C, "longueur, largeur")))),
 ("Renvoyer ou afficher", "Seul return laisse au programme un résultat à réutiliser.", paires((("return n * 2", C), ("8 revient", S, "réutilisable")), (("print(n * 2)", C), ("8 à l'écran", N, "rien à reprendre")), entetes=("dans le bloc", "résultat"))),
 ("La portée", "Une variable créée dans une fonction reste à l'intérieur.", portee),
 ("Les trois mots", "Fonctions et procédures sont les deux sortes de sous-programmes.", familles),
],
"semaines/s06": [
 ("La liste", "Chaque valeur occupe une case numérotée.", liste_noms),
 ("Ajouter à la fin", "append crée une case de plus, après la dernière.", ajout),
 ("Parcourir", "La boucle visite chaque case, dans l'ordre.", parcours),
 ("Deux noms, une liste", "b = a ne copie pas : modifier b modifie aussi a.", alias),
 ("Liste et tuple", "La liste se modifie ; le tuple reste tel qu'il a été créé.", paires((("[3, 5]", "donnee", "liste"), ("[9, 5]", S, "modifiable")), (("(3, 5)", "code", "tuple"), ("erreur", "erreur", "figé")), entetes=("créé", "après [0] = 9"))),
],
"semaines/s07": [
 ("Le dictionnaire", "On retrouve une valeur par sa clé, pas par sa position.", dico),
 ("Écrire dans un dictionnaire", "Une clé existante est remplacée, une clé nouvelle est ajoutée.", remplace),
 ("La valeur de secours", "get évite l'erreur quand la clé manque.", chaine(('get("x", 0)', C), ("absente", Q, "la clé"), ("0", S, "secours"))),
 ("L'ensemble", "Les doublons disparaissent et l'ordre ne compte pas.", paires((("rouge, vert, rouge", "donnee", "on range"), ("{rouge, vert}", S, "l'ensemble")))),
],
"semaines/s08": [
 ("Écrire ou ajouter", "Le mode choisi à l'ouverture décide du sort de l'ancien contenu.", paires((("ancien", N, 'mode "w"'), ("nouveau", X, "l'ancien est perdu")), (("ancien", N, 'mode "a"'), ("ancien + ajout", S, "tout est gardé")), entetes=("avant", "après"))),
 ("Rattraper une erreur", "Si l'essai échoue, le programme passe par except sans s'arrêter.", arbre(("try", A, "on essaie"), ("on continue", S), ("except", X, "on réagit"), ("réussi", "erreur"))),
 ("Le trajet d'une erreur", "Lancée dans la fonction, elle remonte à celui qui l'a appelée.", chaine(("retirer", X, "raise"), ("appelant", Q, "except"), ("suite", S), numeros=True)),
],
"semaines/s09": [
 ("Le test", "Un test compare ce qu'on obtient à ce qu'on attendait.", comparer),
 ("La méthode de débogage", "Une seule modification à la fois, sinon on ne sait pas laquelle a agi.", boucle),
 ("Les versions", "Chaque commit est un point où l'on peut revenir.", chaine("version 1", "version 2", ("version 3", S), note="on peut revenir en arrière")),
],
"semaines/s10": [
 ("L'ordre de construction", "On nomme les actions, puis les données, puis le code.", chaine(("commandes", A), "données", ("fonctions", C), numeros=True)),
 ("Découper la saisie", "La ligne est coupée au premier espace seulement.", coupe),
 ("Deux numérotations", "La personne compte à partir de 1, la liste à partir de 0.", places),
],
"semaines/s11": [
 ("La même idée, deux syntaxes", "Seule l'écriture change d'un langage à l'autre.", paires((('print("a")', C), ('console.log("a")', C)), (("age = 36", C), ("let age = 36;", C)), entetes=("Python", "JavaScript"))),
 ("Un piège de JavaScript", "Avec un texte, + colle. Convertis avant de calculer.", paires((('"3" + 4', C), ('"34"', X, "collé")), (('Number("3") + 4', C), ("7", S, "additionné")))),
],
"semaines/s12": [
 ("L'objet", "Un objet range sous un seul nom plusieurs informations.", objet),
 ("Filtrer puis transformer", "Chaque opération produit une nouvelle liste.", transforme),
],
"semaines/s13": [
 ("Des balises emboîtées", "La liste ul contient des éléments li.", contient("ul : la liste", ("li : Acheter du pain", "donnee"), ("li : Arroser", "donnee"))),
 ("Structure et apparence", "Le HTML dit quoi afficher, le CSS comment.", page_web),
],
"semaines/s14": [
 ("Réagir à un clic", "Le programme attend ; le clic déclenche la fonction.", chaine(("clic", N, "événement"), ("fonction", C), ("effet", S))),
 ("La boucle de l'interface", "On modifie les données, puis on réaffiche.", chaine(("événement", N), ("état", "donnee", "les données"), ("écran", S), numeros=True)),
],
"semaines/s15": [
 ("Objet et texte", "stringify prépare l'envoi, parse reconstruit l'objet.", aller_retour(("objet", "en mémoire"), ("texte", "JSON"), "stringify", "parse", "donnee", "donnee")),
 ("Demande et réponse", "La réponse arrive plus tard : le programme ne reste pas bloqué.", aller_retour(("ta page", "le client"), ("service", "distant"), "demande", "réponse, plus tard")),
],
"semaines/s16": [
 ("Les mêmes tests", "Deux langages, un seul comportement attendu.", arbre(("tests", Q), ("Python", C), ("JavaScript", C))),
 ("Retirer un élément", "splice retire à partir d'une position ; les suivants se décalent.", splice),
],
"semaines/s17": [
 ("Compiler avant d'exécuter", "Les erreurs de type sont signalées avant le lancement.", chaine(("code", C), ("vérification", Q), ("exécution", S), numeros=True)),
 ("Deux divisions", "Entre entiers, Java jette la partie après la virgule.", paires((("7 / 2", C), ("3", X, "entier")), (("7.0 / 2", C), ("3.5", S, "à virgule")))),
],
"semaines/s18": [
 ("Le moule et les objets", "Une classe décrit ; chaque objet a ses propres valeurs.", arbre(("classe Livre", Q, "le moule"), ("livre 1", "donnee", "objet"), ("livre 2", "donnee", "objet"))),
 ("L'encapsulation", "On ne touche au solde qu'à travers les méthodes.", chaine(("dehors", N), ("méthodes", A, "le guichet"), ("solde", "donnee", "privé"))),
],
"semaines/s19": [
 ("L'interface", "Deux classes différentes tiennent la même promesse.", interface),
 ("La composition", "Un prêt est fait d'objets : il contient un livre et un membre.", contient("Prêt", ("Livre", "donnee"), ("Membre", A), cote=True)),
],
"semaines/s20": [
 ("Le tableau", "Sa taille est fixée à la création.", deux_cases),
 ("try et catch", "La même idée qu'en Python, avec d'autres mots.", chaine(("try", A, "on essaie"), ("échec", X), ("catch", Q, "on réagit"))),
],
"semaines/s21": [
 ("Le principe d'un test", "Une entrée connue, un résultat attendu, une comparaison.", chaine(("entrée", "donnee"), ("programme", C), ("attendu ?", Q))),
 ("Tester la frontière", "Essaie juste avant, sur la limite et juste après.", seuil("plein", "réduit", (11, 12, 13), 12)),
],
"semaines/s22": [
 ("Avancer à petits pas", "Après chaque changement, les tests disent si tout tient encore.", chaine(("un seul\nchangement", A), ("tests", Q), ("suivant", S), numeros=True)),
],
"semaines/s23": [
 ("Une table", "Les colonnes nomment les informations, chaque ligne est un enregistrement.", table),
 ("La jointure", "Le numéro commun relie les deux tables.", paires((("pret : 7, Ada", "donnee", "table pret"), ("livre : 7", A, "table livre")))),
],
"semaines/s24": [
 ("Trois responsabilités", "Lire, décider, montrer : trois parties séparées.", chaine(("saisie", N), ("règles", A), ("affichage", S), numeros=True)),
],
"semaines/s25": [
 ("Regrouper", "GROUP BY rassemble les lignes qui ont la même valeur.", groupes),
],
"semaines/s26": [
 ("Filtrer", "On obtient une nouvelle liste ; l'ancienne ne change pas.", chaine("[1,2,3,4]", ("pairs ?", Q), ("[2,4]", S))),
],
"semaines/s27": [
 ("Le pointeur", "p ne contient pas la valeur, mais l'endroit où elle se trouve.", pointeur),
 ("Le tableau en C", "La taille est fixe, et rien ne t'empêche de déborder.", tableau_fixe),
],
"semaines/s28": [
 ("Couper en deux", "Chaque essai élimine la moitié de ce qui reste.", moities),
],
"semaines/s29": [
 ("Client et serveur", "Le client demande, le serveur répond.", aller_retour(("client", "navigateur"), ("serveur", "distant"), "requête", "réponse")),
],
"semaines/s30": [
 ("Ordre ou donnée ?", "Avec un paramètre, la saisie ne devient jamais un ordre.", paires((("texte collé", X), ("un ordre", X, "danger")), (("paramètre ?", S), ("une donnée", S, "sûr")), entetes=("la saisie", "la base comprend"))),
],
"modules/objets": [
 ("La classe", "Un moule, plusieurs objets indépendants.", arbre(("classe Lampe", Q, "le moule"), ("lampe a", "donnee", "objet"), ("lampe b", "donnee", "objet"))),
 ("L'héritage", "Une classe fille reprend ce que sa mère sait faire.", animaux),
 ("Le polymorphisme", "Le même ordre, une réponse propre à chaque objet.", arbre(('"éteins-toi"', A, "le même ordre"), ("lumière", S, "la lampe"), ("son", S, "la radio"))),
 ("La composition", "Une voiture n'est pas un moteur : elle en a un.", contient("Voiture", ("Moteur", "donnee"))),
],
"modules/algo": [
 ("Le tableau", "L'indice donne un accès direct à la case.", lambda d: d.cases(76, 6, ["4", "17", "9", "2"], w=49)),
 ("La recherche dichotomique", "Sur des valeurs triées, on écarte la moitié à chaque regard.", milieu),
 ("Le tri par sélection", "À chaque passage, la plus petite carte restante prend sa place.", tri_cartes),
 ("Le tri par insertion", "Chaque carte est glissée à sa place dans la partie déjà rangée.", tri_insertion),
 ("Le tri à bulles", "Des échanges entre voisines font remonter les plus grandes.", tri_bulles),
 ("Le tri fusion", "On coupe jusqu'aux cartes seules, puis on fusionne dans l'ordre.", tri_fusion),
 ("Le tri rapide", "Le pivot sépare les petites cartes des grandes.", tri_rapide),
 ("Trier avec une clé", "Les mêmes cartes, deux ordres différents.", tri_cle),
 ("La liste chaînée", "Chaque maillon garde une valeur et le lien vers le suivant.", chaine(("12", "donnee", "tête"), ("7", "donnee"), ("30", "donnee"), ("None", N, "fin"))),
 ("Insérer sans décaler", "Deux liens changent, aucune valeur ne bouge.", insertion_maillon),
 ("La pile", "Dernier arrivé, premier sorti, comme des assiettes.", pile),
],
"modules/api": [
 ("Le client et le serveur", "Le client demande, le serveur contrôle puis répond. Il est seul à toucher aux données.", trois_acteurs),
 ("Le trajet d'une requête", "La fonction gerer reçoit la demande et choisit la réponse.", chaine(("GET /films/2", N, "requête"), ("gerer", A, "ton code"), ("200 Heidi", S, "réponse"), numeros=True)),
],
"modules/graphes": [
 ("L'arbre", "Un seul point de départ, et jamais de boucle.", dossiers),
 ("L'arbre binaire de recherche", "Plus petit à gauche, plus grand à droite.", abr),
 ("Le graphe", "Des sommets reliés par des arêtes, avec des boucles possibles.", reseau),
],
}

MOTIF = re.compile(r'<figure class="graphe diagramme">.*?</figure>', re.S)


def generer(page, figures):
    chemin = DOCS / f"{page}.md"
    texte = chemin.read_text(encoding="utf-8")
    trouvees = MOTIF.findall(texte)
    assert len(trouvees) == len(figures), f"{page} : {len(trouvees)} figures, {len(figures)} descriptions"
    suite = iter(enumerate(figures, 1))

    def bloc(_):
        i, (titre, legende, dessin) = next(suite)
        d = Dessin()
        dessin(d)
        return (f'<figure class="graphe diagramme">\n{d.svg(titre + ". " + legende)}\n'
                f'<figcaption><strong>Figure {i}. {E(titre)}</strong> <span>{E(legende)}</span></figcaption>\n</figure>')

    chemin.write_text(MOTIF.sub(bloc, texte), encoding="utf-8")
    return len(figures)


if __name__ == "__main__":
    print(sum(generer(p, f) for p, f in FIGURES.items()), "figures écrites")
