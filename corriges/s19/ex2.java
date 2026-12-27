import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        System.out.println(new Pret(new Doc(clavier.next()), clavier.next()).resume());
    }
}

record Doc(String titre) {}
record Pret(Doc doc, String nom) {
    String resume() { return doc.titre() + " pour " + nom; }
}
