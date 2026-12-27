<?php
$livres = [];
while (($ligne = fgets(STDIN)) !== false) {
    $parties = explode(" ", trim($ligne), 2);
    $commande = $parties[0];
    $titre = $parties[1] ?? "";
    if ($commande === "ajouter") {
        $livres[$titre] = true;
    } elseif ($commande === "lister") {
        foreach ($livres as $nom => $libre) {
            echo $nom, " : ", $libre ? "libre" : "sorti", "\n";
        }
    } elseif ($commande === "quitter") {
        break;
    }
}
