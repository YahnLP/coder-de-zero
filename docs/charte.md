# La charte du développeur

Un programme est lu bien plus souvent qu'il n'est écrit. Ces règles te suivent de la semaine 1 à la fin, et comptent dans la note de chaque semaine.

!!! tip "La relecture automatique"
    Quand tu touches **Vérifier** sous l'éditeur, les écarts les plus courants sont signalés (Python, JavaScript, TypeScript). Ce sont des conseils : ils ne bloquent pas. La relecture ne voit pas tout, en particulier la qualité de tes noms et de tes commentaires : c'est à toi de la juger.

## 1. Nommer

Un nom dit **ce que la chose contient** ou **ce que le sous-programme fait**.

| Quoi | Python | JavaScript, TypeScript, Java |
|---|---|---|
| Variable | `prix_total` | `prixTotal` |
| Sous-programme | `calculer_total` | `calculerTotal` |
| Classe | `CompteBancaire` | `CompteBancaire` |
| Constante | `TAUX_TVA` | `TAUX_TVA` |

- Des mots entiers : `quantite`, pas `qte`.
- Une lettre seule seulement pour un compteur court (`i`) ou une formule de maths (`x`, `n`).
- Un vrai ou faux se lit comme une question : `est_valide`, `a_des_droits`.
- Une liste porte un nom au pluriel : `notes`.

C et SQL ont leurs propres usages : suis ceux du code que tu lis.

## 2. Indenter et présenter

- **Python** : 4 espaces par niveau, jamais de tabulation. L'indentation fait partie du langage.
- **JavaScript, TypeScript** : 2 espaces. **Java, C** : 4 espaces.
- Une instruction par ligne. Au plus 79 caractères en Python, 100 ailleurs.
- Une ligne vide sépare deux idées ; deux lignes vides entourent les sous-programmes en Python.

## 3. Commenter

Un commentaire explique **pourquoi**, pas ce que la ligne dit déjà.

```python
# Inutile : répète le code
total = total + 1          # ajoute 1 à total

# Utile : donne la raison
total = total + 1          # le premier article est offert à part
```

- Un fichier commence par une ligne qui dit à quoi il sert.
- Un commentaire faux est pire que pas de commentaire : mets-le à jour avec le code.
- Ne garde pas de code mort en commentaire : les versions sont là pour ça.

## 4. Découper

- Une **fonction** renvoie un résultat ; une **procédure** agit (voir la [semaine 5](semaines/s05.md)).
- Chaque sous-programme fait **une seule chose**.
- Le même bloc copié deux fois devient un sous-programme.

## 5. Tester

Avant de dire « c'est fini », essaie au moins :

| Cas | Exemple pour une liste de notes |
|---|---|
| **normal** | `12 15 9` |
| **limite** | une seule note, une note de 0, une note de 20 |
| **erreur** | liste vide, texte à la place d'un nombre |

Écris le **résultat attendu avant** de lancer le programme. Un bug corrigé donne un test de plus, pour qu'il ne revienne pas.

## 6. Garder des versions

- Enregistre une version dès que quelque chose marche.
- Un message qui dit ce qui change : `Refuse les notes hors de 0 à 20`, pas `modif`.
- Un mot de passe ou une clé ne va **jamais** dans le code.

## Avant de dire « c'est terminé »

1. Le programme fait ce qui est demandé, cas limites compris.
2. Je l'ai testé moi-même, pas seulement avec l'exemple.
3. Les noms se comprennent sans moi.
4. L'indentation est régulière.
5. Les choix non évidents sont commentés.
6. Aucun essai ni `print` de débogage ne reste.
7. Je peux expliquer chaque ligne à voix haute.
