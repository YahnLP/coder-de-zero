SELECT titre FROM pret GROUP BY titre HAVING COUNT(*) >= 2;
