SELECT pret.nom, livre.titre FROM pret JOIN livre ON livre.numero = pret.numero ORDER BY pret.nom;
