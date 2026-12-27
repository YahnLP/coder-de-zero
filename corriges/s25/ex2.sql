SELECT membre.nom FROM membre LEFT JOIN pret ON pret.nom = membre.nom WHERE pret.nom IS NULL;
