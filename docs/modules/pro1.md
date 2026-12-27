# Travailler en équipe avec Git

**Objectif.** Proposer son travail sans écraser celui des autres : branches, demande de fusion, conflits.

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### Une branche par tâche

Plusieurs personnes écrivent le même programme. Si chacune modifie directement la version principale, un travail à moitié fini casse celui des autres.

Une **branche** est une copie de travail parallèle. La branche principale reste saine pendant que tu travailles dans la tienne, comme un brouillon avant de recopier au propre.

```
git switch -c ajout-recherche
git add .
git commit -m "Ajoute la recherche par titre"
git push -u origin ajout-recherche
```

| Commande | Effet |
|---|---|
| `git switch -c nom` | crée la branche et s'y place |
| `git add .` | choisit les changements du dossier |
| `git commit -m` | les enregistre avec une légende |
| `git push -u origin nom` | envoie la branche sur le serveur |

**Une branche = un sujet.** Une branche courte se relit et se fusionne facilement ; une branche qui vit des semaines accumule les conflits.

<div class="jeu-quiz" data-id="pro1q1" data-bonne="0" data-oui="Oui : la version principale reste saine." data-non="Pense à la version que les autres utilisent.">
<p><strong>À toi :</strong> pourquoi créer une branche ?</p>
<button type="button" data-choix="0">Pour travailler sans casser la version principale</button>
<button type="button" data-choix="1">Pour que Git aille plus vite</button>
<button type="button" data-choix="2">Pour ne plus avoir à enregistrer</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### La demande de fusion

Ta branche est prête. Avant de l'intégrer, tu la **proposes** : c'est la **demande de fusion** (*pull request* sur GitHub, *merge request* sur GitLab). L'équipe voit les lignes changées, commente, puis accepte.

Comme un article relu avant publication : un second regard repère ce que l'auteur ne voit plus.

Une bonne description répond à trois questions :

| Question | Exemple |
|---|---|
| Qu'est-ce qui change ? | Ajout de la recherche par titre |
| Pourquoi ? | La liste devient trop longue |
| Comment vérifier ? | Chercher un titre présent, puis un absent |

Si l'on te demande des modifications, ajoute des commits sur **la même branche** : la demande se met à jour.

Les remarques portent sur le code, pas sur toi. C'est aussi l'une des meilleures façons d'apprendre.

<div class="jeu-quiz" data-id="pro1q2" data-bonne="1" data-oui="Oui : quoi, et comment vérifier." data-non="La personne qui relit doit savoir quoi essayer.">
<p><strong>À toi :</strong> quelle description aide le mieux la personne qui relit ?</p>
<button type="button" data-choix="0">Ça marche chez moi</button>
<button type="button" data-choix="1">Ajoute la recherche ; tester avec un titre absent</button>
<button type="button" data-choix="2">Plusieurs changements divers</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Le conflit

Git sait réunir des changements faits à des **endroits différents**. Mais si deux personnes modifient **les mêmes lignes**, il ne peut pas choisir : c'est un **conflit**. Rien n'est perdu.

Git écrit les deux versions dans le fichier :

```
<<<<<<< HEAD
version d'un côté
=======
version de l'autre
>>>>>>> nom-de-branche
```

| Marque | Sens |
|---|---|
| `<<<<<<< HEAD` | début de la version de ta branche actuelle |
| `=======` | séparation |
| `>>>>>>>` | fin de la version qui arrive |

Pour le résoudre :

1. **comprendre** ce que voulait chaque changement ;
2. écrire le bon résultat, parfois un mélange des deux ;
3. **supprimer les trois marques** ;
4. tester ;
5. `git add` puis `git commit`.

En cas de doute, demande à la personne qui a écrit l'autre version.

<div class="jeu-quiz" data-id="pro1q3" data-bonne="2" data-oui="Oui : les deux personnes avaient une raison." data-non="L&#x27;autre version répondait aussi à un besoin.">
<p><strong>À toi :</strong> que faire face à un conflit ?</p>
<button type="button" data-choix="0">Garder toujours sa propre version</button>
<button type="button" data-choix="1">Supprimer le fichier</button>
<button type="button" data-choix="2">Comprendre les deux changements puis écrire le résultat voulu</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

## 3. S'entraîner

Code directement dans la page, ou sur ton ordinateur puis `python verifier.py pro1`.

### Exercice 1 : Résoudre un conflit

`exercices/pro1/ex1.py`. Aïcha et Bruno ont modifié la même ligne. Les **deux** changements doivent être conservés : la remise, puis le port.

Avec la saisie

```
100
```

le programme affiche

```
95
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```python
prix = int(input())
prix = prix - 10   # remise ajoutée par Aïcha
prix = prix + 5    # frais de port ajoutés par Bruno
print(prix)
```

</details>

### Exercice 2 : Un message de commit utile

`exercices/pro1/ex2.py`. Un bon message décrit le changement. Refuse (`à revoir`) les messages de moins de 10 ou de plus de 50 caractères, et `modification`, `corrections` ou `mise à jour`.

Avec la saisie

```
Ajoute la recherche par titre
```

le programme affiche

```
ok
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```python
message = input()
vagues = ["modification", "corrections", "mise à jour"]
if 10 <= len(message) <= 50 and message.lower() not in vagues:
    print("ok")
else:
    print("à revoir")
```

</details>

### Exercice 3 : Trancher un conflit

`exercices/pro1/ex3.py`. Résous le conflit en suivant la décision écrite dans le fichier.

Avec la saisie

```
thé
```

le programme affiche

```
3
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```python
carte = {"café": 2, "thé": 3, "chocolat": 4}
boisson = input()
print(carte[boisson])
```

</details>

## 4. Créer

Sur ton compte GitHub, crée un dépôt pour le projet de la semaine 10. Fais une branche, une demande de fusion avec une description, puis fusionne-la. Provoque ensuite un conflit entre deux branches et résous-le.

## 5. Se noter sur 20

| Critère | Points |
|---|---|
| Exercices réussis | 10 |
| Une demande de fusion décrite | 5 |
| Un conflit résolu et testé | 5 |

On valide à partir de 14.
