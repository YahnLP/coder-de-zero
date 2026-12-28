ages = {}
for _ in range(int(input())):
    prenom, age = input().split()
    ages[prenom] = int(age)
for prenom, age in ages.items():
    if age >= 18:
        print(prenom)
