articles = input().split(",")
for numero, article in enumerate(articles, start=1):
    print(numero, article.strip())
