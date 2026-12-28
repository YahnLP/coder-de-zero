import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        int n = clavier.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.println(new Ticket());
        }
    }
}

class Ticket {
    static int total = 0;
    private final int numero;

    Ticket() {
        total++;
        numero = total;
    }

    @Override
    public String toString() {
        return "Ticket " + numero;
    }
}
