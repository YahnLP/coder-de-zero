import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        String mot = clavier.next();
        System.out.println(mot.equals("sesame") ? "ok" : "refus\u00e9");
    }
}
