message = input()
vagues = ["modification", "corrections", "mise à jour"]
if 10 <= len(message) <= 50 and message.lower() not in vagues:
    print("ok")
else:
    print("à revoir")
