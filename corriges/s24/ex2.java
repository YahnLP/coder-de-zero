import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        String n = clavier.next();
        while (!n.equals("fin")) {
            if (clavier.nextInt() > 21) System.out.println(n);
            n = clavier.next();
        }
    }
}
