import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        Article[] panier = { new Article(clavier.nextInt()), new Article(clavier.nextInt()) };
        int total = 0;
        System.out.println(total);
    }
}

record Article(int prix) {}
