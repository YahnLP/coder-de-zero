notes = [int(x) for x in input().split()]
mini = notes[0]
for n in notes:
    if n < mini:
        mini = n
print(mini)
