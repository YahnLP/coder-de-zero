import sqlite3

base = sqlite3.connect(":memory:")
base.executescript("""
    CREATE TABLE passages(nom TEXT, salle TEXT, heure INTEGER);
    INSERT INTO passages VALUES
        ('Alice', 'cuisine', 9), ('Bruno', 'bureau', 16),
        ('Chloé', 'cuisine', 16), ('David', 'jardin', 15),
        ('Alice', 'bureau', 17);
""")

# À toi de modifier cette requête
requete = "SELECT nom FROM passages WHERE salle = 'cuisine'"
for ligne in base.execute(requete):
    print(ligne)
