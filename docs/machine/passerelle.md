# Passerelle : une idée, plusieurs écritures

Le programme ci-dessous ne change pas, seule son écriture change. Retrouve dans chaque version la boîte, la répétition et le choix.

```text
METTRE 0 DANS total
METTRE 1 DANS i
TANT QUE i <= 5 FAIRE
    SI i RESTE DE 2 = 0 ALORS
        AJOUTER i À total
    FIN SI
    AJOUTER 1 À i
FIN TANT QUE
AFFICHER total
```

=== "Python"

    ```python
    total = 0
    i = 1
    while i <= 5:
        if i % 2 == 0:
            total += i
        i += 1
    print(total)
    ```

=== "JavaScript"

    ```javascript
    let total = 0;
    let i = 1;
    while (i <= 5) {
      if (i % 2 === 0) {
        total += i;
      }
      i += 1;
    }
    console.log(total);
    ```

## Épreuve de fin de phase (30 minutes, sans ordinateur)

1. Exécuter à la main un programme de 15 cartes jamais vu, avec son tableau (8 points).
2. Trouver et réparer la première carte fautive d'un second programme (6 points).
3. Associer les cartes à leurs écritures dans un langage inconnu (6 points).

Seuil : 14 sur 20. Les sujets sont préparés par le formateur et ne sont pas publiés.
