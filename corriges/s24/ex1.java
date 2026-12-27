import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        Map<Integer, String> prets = new HashMap<>();
        String c = clavier.next();
        while (!c.equals("fin")) {
            int n = clavier.nextInt();
            if (c.equals("preter")) {
                System.out.println(prets.putIfAbsent(n, clavier.next()) == null ? "ok" : "indisponible");
            } else {
                System.out.println(prets.remove(n) != null ? "ok" : "erreur");
            }
            c = clavier.next();
        }
    }
}
