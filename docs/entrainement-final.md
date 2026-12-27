# Entraînement à l'épreuve finale

Un sujet public pour répéter l'épreuve de la semaine 38. La vraie épreuve, en [semaine 38](semaines/s38.md), tire au sort un autre programme. Si tu connais déjà Go, fais tout de même l'exercice : il sert à répéter la méthode.

**Durée conseillée :** 48 heures. Documentation autorisée ([go.dev](https://go.dev/doc/)), IA interdite.

**Programme fourni :** `exercices/entrainement/ex1.go`, un gestionnaire de tâches qui comprend `ajouter texte`, `lister` et `quitter`.

**À faire :** ajouter `terminer numéro`, qui retire la tâche. Un numéro absent ou invalide affiche `erreur`.

Après avoir installé Go, vérifie avec :

```
python verifier.py entrainement --commande "go run {}" --extension go
```

Puis défends tes choix à voix haute à une personne ou en t'enregistrant, avec le barème de la [semaine 38](semaines/s38.md).

<details markdown="1">
<summary>Corrigé (après la soutenance)</summary>

```go
package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func main() {
	clavier := bufio.NewScanner(os.Stdin)
	taches := []string{}
	for clavier.Scan() {
		mot, reste, _ := strings.Cut(clavier.Text(), " ")
		switch mot {
		case "ajouter":
			taches = append(taches, reste)
		case "lister":
			for i, t := range taches {
				fmt.Println(i+1, t)
			}
		case "terminer":
			n, err := strconv.Atoi(reste)
			if err != nil || n < 1 || n > len(taches) {
				fmt.Println("erreur")
			} else {
				taches = append(taches[:n-1], taches[n:]...)
			}
		case "quitter":
			return
		}
	}
}
```

</details>
