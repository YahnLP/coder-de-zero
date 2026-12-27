import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        System.out.println(new Fiche(clavier.next()).titre);
    }
}

class Fiche {
    String titre;
    Fiche(String titre) { this.titre = titre; }
}
