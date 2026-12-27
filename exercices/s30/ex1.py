import sqlite3
base = sqlite3.connect(":memory:")
base.execute("CREATE TABLE m(nom TEXT)")
base.execute("INSERT INTO m VALUES ('Ada'), ('Bob')")
nom = input()
for (n,) in base.execute("SELECT nom FROM m WHERE nom = '" + nom + "'"):
    print(n)
