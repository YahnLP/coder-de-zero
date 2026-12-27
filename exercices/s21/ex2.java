import java.util.*;

public class Main {
    static int prix(int age) {
        if (age <= 4) return 0;
        if (age <= 12) return 8;
        return 12;
    }

    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        System.out.println(prix(clavier.nextInt()));
    }
}
