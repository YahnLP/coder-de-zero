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

Le temps dépend beaucoup de ton point de départ. Choisis la colonne qui te ressemble (« Débutant », « À l'aise » ou « A codé »).

- **Débutant complet** : tu n'as jamais programmé et l'ordinateur ne t'est pas très familier.
- **À l'aise avec l'informatique** : tu gères bien fichiers et logiciels, mais tu n'as pas programmé.
- **A déjà un peu programmé** : des scripts ou quelques cours.

<div class="compact" markdown="1">

| Étape | Débutant | À l'aise | A codé |
|---|---|---|---|
| Missions du génie et passerelle | 8 h | 5 h | 3 h |
| Bases avec Python (semaines 1 à 10) | 115 h | 65 h | 35 h |
| Structures et algorithmes de base | 10 h | 5 h | 5 h |
| Web avec JavaScript (11 à 16) | 65 h | 35 h | 20 h |
| Java, SQL et objets (17 à 24) | 85 h | 50 h | 25 h |
| Autres logiques (25 à 30) | 55 h | 30 h | 20 h |
| Autonomie et projet (31 à 38) | 115 h | 75 h | 55 h |
| Pratiques d'équipe | 20 h | 10 h | 5 h |
| Développement web avancé | 45 h | 25 h | 15 h |
| **Parcours obligatoire** | **520 h** | **305 h** | **180 h** |
| Arbres et graphes (en plus) | 10 h | 5 h | 5 h |
| Durée à 10 h par semaine | 12 mois | 7 mois | 4 mois |
| Durée à 5 h par semaine | 24 mois | 14 mois | 8 mois |

</div>

Le parcours obligatoire est celui que demande l'attestation : semaines 1 à 38 et tous les modules, sauf les arbres et graphes. Ces chiffres sont calculés à partir du volume réel des leçons, exemples, exercices et projets, avec des vitesses supposées. **Compte large** : être bloqué fait partie de l'apprentissage.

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

Un téléphone, une tablette ou un ordinateur permet de suivre les leçons et de coder **dans la page** en Python, JavaScript, SQL, TypeScript, React, HTML, Java et C. Un ordinateur avec un vrai clavier reste nettement plus confortable.

### Pour mener le parcours jusqu'au bout : un ordinateur

Il devient **nécessaire** pour la phase d'autonomie (31 à 38) et le projet complet.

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
| Semaine 17 (conseillé) | [JDK](https://adoptium.net/) 17 ou plus | Java |
| Semaine 27 (conseillé) | `gcc` (sous Windows avec [MSYS2](https://www.msys2.org/)) | C |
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

## Logiciels libres utilisés

La page de code repose sur [Pyodide](https://github.com/pyodide/pyodide) (MPL 2.0), [CodeMirror](https://github.com/codemirror/dev) (MIT) et [friendly-traceback](https://github.com/friendly-traceback/friendly-traceback) (MIT) avec ses dépendances stack_data, executing, asttokens et pure_eval (MIT). Java est compilé par `javac` (OpenJDK, GPL 2 avec exception Classpath) et [TeaVM](https://teavm.org) (Apache 2.0), réunis par [LiveCodes](https://github.com/live-codes/java) (Apache 2.0). Le C est compilé par [Clang/LLVM](https://llvm.org/) (Apache 2.0 avec exception LLVM), dans sa version WebAssembly de [YoWASP](https://github.com/YoWASP/clang) (ISC).
