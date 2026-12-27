SELECT nom, titre FROM pret WHERE jours > (SELECT AVG(jours) FROM pret) ORDER BY nom;
