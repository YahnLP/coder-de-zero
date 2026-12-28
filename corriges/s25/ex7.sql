SELECT titre FROM livre
WHERE pages > (SELECT AVG(pages) FROM livre)
ORDER BY titre;
