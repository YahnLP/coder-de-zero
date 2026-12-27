methode, chemin, version = input().split()
if methode != "GET":
    print(405)
elif chemin in ("/", "/livres"):
    print(200)
else:
    print(404)
