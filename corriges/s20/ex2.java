import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        String s = clavier.next();
        try {
            System.out.println(2 * Integer.parseInt(s));
        } catch (NumberFormatException e) {
            System.out.println("invalide");
        }
    }
}
