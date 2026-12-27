import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        int a = clavier.nextInt(), b = clavier.nextInt(), c = clavier.nextInt();
        System.out.println(Math.max(a, Math.max(b, c)));
    }
}
