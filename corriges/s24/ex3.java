import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        var nombre = new HashMap<String, Integer>();
        String n = clavier.next();
        while (!n.equals("fin")) {
            int deja = nombre.getOrDefault(n, 0);
            if (deja < 3) {
                nombre.put(n, deja + 1);
                System.out.println("ok");
            } else {
                System.out.println("refus");
            }
            n = clavier.next();
        }
    }
}
