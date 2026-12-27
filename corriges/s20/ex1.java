import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        Map<String, Integer> stock = new TreeMap<>();
        String a = clavier.next();
        while (!a.equals("fin")) {
            stock.merge(a, clavier.nextInt(), Integer::sum);
            a = clavier.next();
        }
        for (var e : stock.entrySet()) System.out.println(e.getKey() + " " + e.getValue());
    }
}
