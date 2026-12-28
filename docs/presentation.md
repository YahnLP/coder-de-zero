# Avant de commencer

## La rigueur, dès le début

Un programme qui marche ne suffit pas. Lis la [charte du développeur](charte.md) avant la semaine 1, et passe les [jalons](jalons.md) au fil du parcours.

## Le principe

Programmer, c'est d'abord dire précisément à une machine quoi faire, dans toutes les situations. Le langage vient ensuite : c'est une façon de l'écrire.

Le parcours suit cet ordre.

1. **Penser comme un programmeur.** Tu donnes des consignes en français à un génie de mauvaise foi, qui les applique à la lettre et cherche la situation où elles échouent. Tu corriges jusqu'à ce qu'elles résistent.
2. **Passer au code.** Tu réécris tes propres consignes en Python.
3. **Changer de langage.** Tu retrouves les mêmes idées en JavaScript, Java, SQL et C.
4. **Devenir autonome.** Tu apprends seul un langage que tu ne connais pas, et tu construis un projet avec.

Aucune connaissance préalable n'est demandée.

## Le temps à prévoir

| Étape | Semaines | Durée estimée |
|---|---|---|
| Missions du génie et passerelle | avant la semaine 1 | 4 à 8 heures |
| Bases avec Python | 1 à 10 | 80 à 100 heures |
| Structures et algorithmes de base | après la semaine 10 | 8 à 12 heures |
| Arbres et graphes (avancé, facultatif) | ensuite | 8 à 12 heures |
| Web avec JavaScript | 11 à 16 | 48 à 60 heures |
| Java, SQL et objets | 17 à 24, dont 19 bis | 72 à 90 heures |
| Autres logiques | 25 à 30 | 48 à 60 heures |
| Autonomie et projet | 31 à 38 | 64 à 80 heures |
| **Parcours complet** | **40 semaines environ** | **330 à 410 heures** |

Cela représente **8 à 10 heures par semaine pendant environ 9 mois**. Avec 4 à 5 heures par semaine, compte environ 18 mois.

## Les efforts attendus

- **Travailler régulièrement** : plusieurs séances courtes valent mieux qu'une seule longue.
- **Prévoir avant d'exécuter** : écris ce que tu attends, puis compare.
- **Chercher seul au moins 20 minutes** avant de demander de l'aide.
- **Taper le code toi-même**, sans copier le corrigé.
- **Refaire le lendemain** un exercice pour lequel tu as regardé le corrigé.
- **Expliquer à voix haute** ce que fait ton programme.

Tu seras souvent bloqué. C'est une partie normale du métier, pas le signe que tu n'es pas fait pour cela.

## Les pré-requis

**Aucune connaissance en programmation n'est demandée.** Il est préférable de savoir déjà :

- utiliser un clavier et un navigateur web ;
- créer, ranger et retrouver des fichiers et des dossiers ;
- télécharger et installer un logiciel ;
- faire des calculs simples.

L'anglais n'est pas exigé, mais les messages d'erreur et les documentations sont souvent en anglais.

## Ton poste de travail

### Pour commencer : un navigateur suffit

Un téléphone, une tablette ou un ordinateur permet de suivre les leçons et de coder **dans la page** en Python, JavaScript, SQL, TypeScript, React et HTML. Un ordinateur avec un vrai clavier reste nettement plus confortable.

### Pour mener le parcours jusqu'au bout : un ordinateur

Il devient **nécessaire** pour Java (semaines 17 à 22 et 24), le C (semaine 27), la phase d'autonomie (31 à 38) et le projet complet.

| Élément | Minimum | Conseillé |
|---|---|---|
| Système | Windows 10 ou 11, macOS ou Linux, à jour, 64 bits | |
| Mémoire | 4 Go | 8 Go ou plus |
| Espace libre | 10 Go | 20 Go |
| Droits | pouvoir installer des logiciels | |
| Réseau | connexion pour télécharger | |

Les valeurs de mémoire et d'espace sont indicatives. Exception : [Docker Desktop sous Windows](https://docs.docker.com/desktop/setup/install/windows-install/) demande **8 Go** et la virtualisation activée.

Un Chromebook, ou un ordinateur d'entreprise ou d'établissement verrouillé, peut empêcher les installations.

### Le lab à installer, au fur et à mesure

N'installe pas tout d'un coup.

| Quand | Logiciel | Pour |
|---|---|---|
| Dès que tu as un ordinateur | [Visual Studio Code](https://code.visualstudio.com/) | écrire le code, avec son terminal intégré |
| Semaines 1 à 10 | [Python 3](https://www.python.org/downloads/) | exercices et correcteur |
| Semaine 9 | [Git](https://git-scm.com/downloads) et un compte [GitHub](https://github.com/) | garder et partager ton code |
| Semaine 11 | [Node.js](https://nodejs.org/) 24 | JavaScript, TypeScript, React, projet |
| Semaine 17 | [JDK](https://adoptium.net/) 17 ou plus | Java |
| Semaine 27 | `gcc` (sous Windows avec [MSYS2](https://www.msys2.org/)) | C |
| Semaines 31 à 38 | [Go](https://go.dev/dl/), [Ruby](https://www.ruby-lang.org/fr/downloads/) ou le langage choisi | autonomie |
| Projet complet, facultatif | [Docker](https://docs.docker.com/get-started/get-docker/) | emballer l'application |

Aucune machine virtuelle ni aucun serveur n'est nécessaire. Aucun outil payant n'est nécessaire pour un apprenant individuel.

Pour vérifier une installation, tape dans un terminal `python --version`, `git --version`, `node --version` ou `java -version` : un numéro de version doit s'afficher. La suite est expliquée sur la [page Démarrer](demarrer.md).

Personne d'autre n'est nécessaire : les exercices et l'épreuve finale se vérifient seul. Un binôme ou un formateur est un plus. Si tu utilises une IA, demande-lui un indice ou une question, jamais la solution.

## À la fin, tu sauras

- transformer un besoin en étapes précises, cas particuliers compris ;
- écrire, tester et corriger un programme ;
- lire du code que tu n'as pas écrit ;
- apprendre un nouveau langage avec sa documentation.

Tu ne seras pas expert de chaque langage rencontré : l'expérience vient avec les projets suivants.

[Commencer la mission 1](genie/bibliotheque.html){ .md-button .md-button--primary }

!!! warning "Durées à valider"
    Ces durées sont des estimations : aucun apprenant n'a encore suivi le parcours.

## Logiciels libres utilisés

La page de code repose sur [Pyodide](https://github.com/pyodide/pyodide) (MPL 2.0), [CodeMirror](https://github.com/codemirror/dev) (MIT) et [friendly-traceback](https://github.com/friendly-traceback/friendly-traceback) (MIT) avec ses dépendances stack_data, executing, asttokens et pure_eval (MIT).
