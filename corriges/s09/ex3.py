def signe(n):
    if n > 0:
        return "positif"
    if n < 0:
        return "negatif"
    return "nul"

print(signe(int(input())))
