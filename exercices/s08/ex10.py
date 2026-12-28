def reserver(places, demande):
    # à toi : raise ValueError(...) quand la demande est refusée
    return places - demande


print(reserver(int(input()), int(input())))
