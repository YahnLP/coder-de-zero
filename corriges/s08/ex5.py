total = 0
refus = 0
l = input()
while l != "fin":
    try:
        total += int(l)
    except ValueError:
        refus += 1
    l = input()
print(total, refus)
