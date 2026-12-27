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
	stock := map[string]int{}
	for clavier.Scan() {
		mots := strings.Fields(clavier.Text())
		if len(mots) == 0 {
			continue
		}
		switch mots[0] {
		case "ajouter":
			n, _ := strconv.Atoi(mots[2])
			stock[mots[1]] += n
		case "voir":
			fmt.Println(mots[1], stock[mots[1]])
		case "quitter":
			return
		}
	}
}
