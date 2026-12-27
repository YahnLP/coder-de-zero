from urllib.parse import parse_qsl, urlsplit
cible = input()
for k, v in parse_qsl(urlsplit(cible).query):
    print(k + "=" + v)
