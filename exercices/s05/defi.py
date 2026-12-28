import turtle


def dessiner_petale(taille):
    """Dessine un pétale rempli."""
    turtle.begin_fill()
    for moitie in range(2):
        turtle.circle(taille, 60)
        turtle.left(120)
    turtle.end_fill()


turtle.color("crimson", "pink")
for numero in range(8):
    dessiner_petale(90)
    turtle.left(45)
turtle.dot(30, "gold")
turtle.done()
