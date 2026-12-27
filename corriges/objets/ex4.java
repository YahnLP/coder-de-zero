public class Main {
    public static void main(String[] args) {
        java.util.Scanner clavier = new java.util.Scanner(System.in);
        int c = clavier.nextInt();
        Forme[] formes = { new Rectangle(2, 3), new Carre(c) };
        int total = 0;
        for (Forme x : formes) total += x.aire();
        System.out.println(total);
    }
}

interface Forme { int aire(); }
record Rectangle(int l, int h) implements Forme {
    public int aire() { return l * h; }
}
record Carre(int c) implements Forme {
    public int aire() { return c * c; }
}
