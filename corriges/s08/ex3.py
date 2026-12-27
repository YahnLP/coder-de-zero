try:
    with open("score.txt", encoding="utf-8") as f:
        print(f.read().strip())
except FileNotFoundError:
    print(0)
