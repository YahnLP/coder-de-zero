# Relire du code, même écrit par une IA

**Objectif.** Trouver les erreurs d'un code qui a l'air juste. En entreprise, on relit plus qu'on n'écrit.

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### Avoir l'air juste ne suffit pas

Un code reçu, d'un collègue ou d'un assistant, se vérifie **par des essais**, surtout aux limites : liste vide, valeur exacte du seuil, doublon.

<div class="jeu-quiz" data-id="pro2q1" data-bonne="1" data-oui="Oui : c&#x27;est à la limite que l&#x27;erreur se cache." data-non="Cherche la valeur où la règle change.">
<p><strong>À toi :</strong> quelle saisie teste le mieux « remise à partir de 100 » ?</p>
<button type="button" data-choix="0">50</button>
<button type="button" data-choix="1">100</button>
<button type="button" data-choix="2">500</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Commenter une relecture

Un bon commentaire vise le code, pas la personne : il dit **le cas qui échoue** et propose une piste.

<div class="jeu-quiz" data-id="pro2q2" data-bonne="1" data-oui="Oui : un cas précis et une piste." data-non="La personne doit pouvoir reproduire le problème.">
<p><strong>À toi :</strong> quel commentaire est le plus utile ?</p>
<button type="button" data-choix="0">C&#x27;est mal écrit</button>
<button type="button" data-choix="1">Avec une liste vide, on divise par zéro : prévoir ce cas ?</button>
<button type="button" data-choix="2">Il faut tout refaire</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Ta responsabilité

Le code que tu livres est le tien, quelle que soit son origine. Si tu ne peux pas l'expliquer ligne par ligne, il n'est pas prêt. Ne colle jamais de secret ni de donnée d'entreprise dans un outil extérieur sans autorisation.

<div class="jeu-quiz" data-id="pro2q3" data-bonne="2" data-oui="Oui." data-non="Ni confiance aveugle, ni rejet automatique.">
<p><strong>À toi :</strong> un assistant te propose une fonction. Que fais-tu ?</p>
<button type="button" data-choix="0">Je la livre, elle a l&#x27;air propre</button>
<button type="button" data-choix="1">Je la refuse par principe</button>
<button type="button" data-choix="2">Je la lis, je la teste aux limites, puis je décide</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

## 3. S'entraîner

Code directement dans la page, ou sur ton ordinateur puis `python verifier.py pro2`.

### Exercice 1 : La liste vide

`exercices/pro2/ex1.py`. Le code plante sans aucune note. Affiche alors `aucune`.

Avec la saisie

```
12 15 9
```

le programme affiche

```
12
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```python
notes = [int(x) for x in input().split()]
if notes:
    print(sum(notes) // len(notes))
else:
    print("aucune")
```

</details>

### Exercice 2 : Doublons

`exercices/pro2/ex2.py`. Le code proposé ne respecte pas la consigne écrite en commentaire.

Avec la saisie

```
poire kiwi poire abricot
```

le programme affiche

```
poire kiwi abricot
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```python
mots = input().split()
vus = []
for mot in mots:
    if mot not in vus:
        vus.append(mot)
print(" ".join(vus))
```

</details>

### Exercice 3 : La limite

`exercices/pro2/ex3.py`. La remise s'applique **à partir de** 100 euros.

Avec la saisie

```
100
```

le programme affiche

```
90
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```python
# "Remise de 10 % à partir de 100 euros"
total = int(input())
if total >= 100:
    total = total * 90 // 100
print(total)
```

</details>

### Exercice 4 : Le panier partagé

`exercices/pro2/ex4.py`. Chaque client doit avoir son propre panier.

Avec la saisie

```
pain
lait
```

le programme affiche

```
pain
lait
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```python
def ajouter(article, panier=None):
    if panier is None:
        panier = []
    panier.append(article)
    return panier

premier = ajouter(input())
second = ajouter(input())
print(" ".join(premier))
print(" ".join(second))
```

</details>

## 4. Créer

Reprends un de tes programmes de plus d'un mois. Écris trois commentaires de relecture, chacun avec le cas qui échoue, puis corrige.

## 5. Se noter sur 20

| Critère | Points |
|---|---|
| Exercices réussis | 10 |
| Trois commentaires précis | 5 |
| Un test ajouté pour chaque correction | 5 |

On valide à partir de 14.
