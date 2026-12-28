import turtle


def dessiner(valeurs, bas, couleur):
    """Trace une barre par valeur."""
    turtle.color(couleur)
    turtle.pensize(14)
    for rang, valeur in enumerate(valeurs):
        turtle.penup()
        turtle.goto(-150 + rang * 40, bas)
        turtle.pendown()
        turtle.goto(-150 + rang * 40, bas + valeur * 15)


notes = [7, 2, 9, 4, 8, 1, 6, 3]
dessiner(notes, 20, "tomato")
dessiner(sorted(notes), -180, "seagreen")
turtle.done()
