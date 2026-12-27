import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        int n = clavier.nextInt(), s = 0;
        for (int i = 0; i < n; i++) s += clavier.nextInt();
        if (n == 0) System.out.println("vide");
        else System.out.println(s / n);
    }
}
