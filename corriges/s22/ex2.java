import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        int[] v = { clavier.nextInt(), clavier.nextInt(), clavier.nextInt() };
        int s = 0;
        for (int x : v) s += x;
        System.out.println(s);
    }
}
