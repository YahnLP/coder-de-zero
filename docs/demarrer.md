# Démarrer

**Tu peux commencer sans rien installer.** Sous chaque exercice en Python, JavaScript ou SQL, le bouton « Coder ici, dans la page » ouvre un éditeur.

| Bouton | Ce qu'il fait |
|---|---|
| Vérifier | lance les tests et valide l'exercice |
| Pas à pas | déroule un programme Python ligne par ligne, avec ses variables |
| Recommencer | revient au programme de départ |
| Télécharger | enregistre ton fichier sur ton appareil |

Ton code reste dans le navigateur de cet appareil. Le premier lancement de Python télécharge plusieurs mégaoctets.

Le matériel et les logiciels conseillés sont listés dans [Avant de commencer](presentation.md#ton-poste-de-travail).

## Sur ton ordinateur

Savoir installer un langage et lancer un programme fait partie du métier : fais-le pendant les premières semaines. C'est **obligatoire** pour Java (semaine 17) et C. La suite demande un ordinateur sous Windows, macOS ou Linux.

### 1. Installer Python

Télécharge Python 3 sur [python.org](https://www.python.org/downloads/). Sous Windows, coche la case qui ajoute Python au `PATH`. L'éditeur IDLE, fourni avec Python, suffit pour commencer.

### 2. Récupérer les exercices

Sur la [page GitHub du parcours](https://github.com/YahnLP/coder-de-zero), choisis **Code** puis **Download ZIP**. **Décompresse** l'archive (sous Windows : clic droit, « Extraire tout ») : on ne peut pas travailler à l'intérieur du ZIP.

### 3. Ouvrir un terminal dans le bon dossier

Le terminal est une fenêtre où l'on tape des commandes. Ouvre d'abord le dossier qui **contient** `verifier.py`, puis :

| Système | Comment faire |
|---|---|
| Windows 11 | clic droit dans le dossier, « Ouvrir dans le Terminal » |
| Windows 10 | clique dans la barre d'adresse du dossier, écris `cmd`, puis Entrée |
| macOS | ouvre l'application Terminal, écris `cd ` (avec l'espace), glisse le dossier dans la fenêtre, puis Entrée |
| Linux | clic droit dans le dossier, « Ouvrir un terminal ici » (selon la distribution) |

### 4. Vérifier que tout marche

```
python verifier.py s01
```

| Message | Que faire |
|---|---|
| `python` introuvable | essaie `py verifier.py s01` (Windows) ou `python3 verifier.py s01` (macOS, Linux) |
| `can't open file ... verifier.py` | le terminal n'est pas dans le bon dossier : reprends l'étape 3 |
| `A REVOIR` partout | normal au premier lancement |

Les exercices sont dans `exercices/s01/` : l'exercice 1 est le fichier `ex1.py`, l'exercice 2 `ex2.py`, et ainsi de suite. Modifie, **enregistre**, relance.

Quand des exercices réussissent, le correcteur affiche un code `CDZ-...`. Colle-le sur la page de la semaine : il alimente ton [attestation](attestation.md).

## À partir de la semaine 11

Installer Node.js (version 24) depuis [nodejs.org](https://nodejs.org/). Le même correcteur lance les fichiers JavaScript : `python verifier.py s11`.

## À partir de la semaine 17

Installer un JDK récent (version 17 ou plus), par exemple depuis [adoptium.net](https://adoptium.net/). La semaine 23 (SQL) n'a besoin que de Python.

## Semaine 27

Installer le compilateur C `gcc` (sous Windows, par exemple avec [MSYS2](https://www.msys2.org/)).

## La méthode de travail

1. Essayer seul au moins 20 minutes.
2. Noter : ce que j'attendais, ce que j'observe, ce que j'ai essayé.
3. Demander de l'aide à un pair ou à un formateur avec ces trois lignes.
4. Ouvrir le corrigé en dernier, puis refaire l'exercice le lendemain sans le regarder.

Une IA peut donner un indice ou poser une question. Elle ne doit pas écrire la solution à ta place.
