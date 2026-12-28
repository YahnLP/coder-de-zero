from datetime import date, timedelta

retrait = date.fromisoformat(input())
print(retrait + timedelta(days=14))
