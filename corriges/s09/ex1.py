notes = [int(x) for x in input().split()]
total = 0
for i in range(len(notes)):
    total += notes[i]
print(total / len(notes))
