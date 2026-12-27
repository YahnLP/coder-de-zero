import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        int n = clavier.nextInt();
        var mots = new ArrayList<String>();
        for (int i = 0; i < n; i++) mots.add(clavier.next());
        for (int i = n - 1; i >= 0; i--) System.out.println(mots.get(i));
    }
}
