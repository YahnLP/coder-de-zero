import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        var annuaire = new HashMap<String, String>();
        String n = clavier.next();
        while (!n.equals("fin")) {
            annuaire.put(n, clavier.next());
            n = clavier.next();
        }
        System.out.println(annuaire.getOrDefault(clavier.next(), "inconnu"));
    }
}
