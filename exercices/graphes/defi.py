import turtle


def dessiner_arbre(longueur):
    """Dessine une branche, puis deux arbres plus petits."""
    if longueur < 8:
        return
    turtle.forward(longueur)
    turtle.left(30)
    dessiner_arbre(longueur * 0.7)
    turtle.right(60)
    dessiner_arbre(longueur * 0.7)
    turtle.left(30)
    turtle.backward(longueur)


turtle.penup()
turtle.goto(0, -180)
turtle.setheading(90)
turtle.pendown()
turtle.color("sienna")
dessiner_arbre(100)
turtle.done()
