# Démarrer

Les missions du génie se jouent dans le navigateur. L'installation ci-dessous sert à partir de la semaine 1.

Il suffit d'un ordinateur (Windows, macOS ou Linux). Aucune connaissance préalable.

**Il faut un ordinateur pour coder.** Les missions et les leçons se lisent sur téléphone, pas les exercices.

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

Installer Node.js (version LTS) depuis [nodejs.org](https://nodejs.org/). Le même correcteur lance les fichiers JavaScript : `python verifier.py s11`.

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
