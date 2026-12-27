SELECT numero FROM livre WHERE numero NOT IN (SELECT numero FROM pret) ORDER BY numero;
