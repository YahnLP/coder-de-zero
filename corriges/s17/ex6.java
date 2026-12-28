import java.util.*;

public class Main {
    static String initiales(String nom) {
        String resultat = "";
        for (String mot : nom.trim().split(" +")) {
            resultat += mot.substring(0, 1).toUpperCase() + ".";
        }
        return resultat;
    }

    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        System.out.println(initiales(clavier.nextLine()));
    }
}
