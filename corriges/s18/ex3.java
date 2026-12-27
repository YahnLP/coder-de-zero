import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        Compteur c = new Compteur();
        c.monter();
        c.baisser();
        c.baisser();
        System.out.println(c.valeur());
    }
}

class Compteur {
    private int n;
    void monter() { n++; }
    void baisser() { if (n > 0) n--; }
    int valeur() { return n; }
}
