public class Main {
    public static void main(String[] args) {
        int hauteur = 5;
        for (int ligne = 1; ligne <= hauteur; ligne++) {
            String espaces = " ".repeat(hauteur - ligne);
            String etoiles = "*".repeat(2 * ligne - 1);
            System.out.println(espaces + etoiles);
        }
    }
}
