import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        int n = clavier.nextInt();
        System.out.println(n >= 16 ? "TB" : n >= 14 ? "B" : n >= 12 ? "AB" : "aucune");
    }
}
