notes = [int(x) for x in input().split()]
total = 0
for i in range(1, len(notes)):
    total += notes[i]
print(total / len(notes))
