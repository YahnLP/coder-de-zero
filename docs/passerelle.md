# Passerelle : de ta consigne au code

Tu as déjà écrit ces programmes contre le génie. Ici, tu les retranscris en Python : les idées sont les tiennes, seule l'écriture est nouvelle.

| Avec le génie | En Python |
|---|---|
| une condition « si ... » | `if condition:` |
| pour chaque personne | `while` et `input()` |
| mon carnet | une liste : `carnet.append(x)`, `x in carnet` |
| ajouter 1 à mon compteur | `compteur += 1` |
| ta fonction « encaisser » | `def encaisser():` |

Lire une ligne : `input()`. Découper en mots : `ligne.split()`. Afficher : `print`. Les semaines 1 à 10 reprennent ensuite chaque notion en détail : ne cherche pas à tout comprendre maintenant.

Installe Python (page [Démarrer](demarrer.md)), puis vérifie avec `python verifier.py passerelle`. Les tests reprennent les situations du génie.

## Le portier (mission 2)

La première ligne donne le nombre de places. Chaque ligne suivante est `nom billet` (`-` s'il n'y a pas de billet), jusqu'à `fin`. Affiche le nom de chaque personne qui entre.

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```python
places = int(input())
carnet = []
compteur = 0
ligne = input()
while ligne != "fin":
    nom, billet = ligne.split()
    if billet != "-" and billet not in carnet and compteur < places:
        carnet.append(billet)
        compteur += 1
        print(nom)
    ligne = input()
```

</details>

## Le client change d'avis (mission 4)

Même programme, mais une ligne peut finir par `invite` : ces personnes entrent sans billet, s'il reste une place.

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```python
places = int(input())
carnet = []
compteur = 0
ligne = input()
while ligne != "fin":
    mots = ligne.split()
    nom, billet = mots[0], mots[1]
    invite = len(mots) == 3
    valable = billet != "-" and billet not in carnet
    if (invite or valable) and compteur < places:
        if not invite:
            carnet.append(billet)
        compteur += 1
        print(nom)
    ligne = input()
```

</details>

## Un nom parmi beaucoup (mission 3)

La première ligne donne des noms classés, séparés par des espaces ; la seconde le nom cherché. Ouvre toujours la page du milieu (`(debut + fin) // 2`). Affiche chaque nom lu, puis `trouve` ou `absent`.

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```python
noms = input().split()
cherche = input()
debut = 0
fin = len(noms) - 1
resultat = "absent"
while debut <= fin and resultat == "absent":
    milieu = (debut + fin) // 2
    print(noms[milieu])
    if noms[milieu] == cherche:
        resultat = "trouve"
    elif noms[milieu] < cherche:
        debut = milieu + 1
    else:
        fin = milieu - 1
print(resultat)
```

</details>
