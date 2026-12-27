SELECT membre.ville, COUNT(pret.nom) FROM membre LEFT JOIN pret ON pret.nom = membre.nom GROUP BY membre.ville ORDER BY membre.ville;
