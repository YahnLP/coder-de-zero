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
