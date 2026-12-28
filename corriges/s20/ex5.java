import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        Set<String> mots = new HashSet<>();
        for (String mot : clavier.nextLine().split(" ")) {
            mots.add(mot);
        }
        System.out.println(mots.size());
    }
}
