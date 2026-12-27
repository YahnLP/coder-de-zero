notes = [int(x) for x in input().split()]
if notes:
    print(sum(notes) // len(notes))
else:
    print("aucune")
