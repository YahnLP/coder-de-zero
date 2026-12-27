stock = {}
ligne = input()
while ligne != "fin":
    article, q = ligne.split()
    stock[article] = stock.get(article, 0) + int(q)
    ligne = input()
for article in sorted(stock):
    print(article, stock[article])
