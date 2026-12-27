import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        int age = clavier.nextInt();
        System.out.println(age >= 18 && age <= 25);
    }
}
