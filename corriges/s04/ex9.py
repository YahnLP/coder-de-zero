objectif = int(input())
par_semaine = int(input())
economies = 0
semaines = 0
while economies < objectif:
    economies += par_semaine
    semaines += 1
print(semaines)
