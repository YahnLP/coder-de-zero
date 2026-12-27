import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        Livre l = new Livre(clavier.next());
        System.out.println(l.emprunter());
        System.out.println(l.emprunter());
    }
}

class Livre {
    private final String titre;
    private boolean disponible = true;

    Livre(String titre) { this.titre = titre; }

    String titre() { return titre; }

    boolean emprunter() {
        if (!disponible) return false;
        disponible = false;
        return true;
    }
}
