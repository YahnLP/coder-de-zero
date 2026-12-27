import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        Tarif t = clavier.next().equals("plein") ? new Plein() : new Reduit();
        System.out.println(t.prix());
    }
}

interface Tarif { int prix(); }
class Plein implements Tarif { public int prix() { return 10; } }
class Reduit implements Tarif { public int prix() { return new Plein().prix() / 2; } }
