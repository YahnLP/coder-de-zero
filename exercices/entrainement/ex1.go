package main

import (
	"bufio"
	"fmt"
	"os"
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
		case "quitter":
			return
		}
	}
}
