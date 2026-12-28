import java.util.*;

public class Main {
    static int aire(int cote) {
        return aire(cote, cote);
    }

    static int aire(int longueur, int largeur) {
        return longueur * largeur;
    }

    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        System.out.println(aire(clavier.nextInt()));
        System.out.println(aire(clavier.nextInt(), clavier.nextInt()));
    }
}
