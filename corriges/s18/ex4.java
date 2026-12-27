import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        Rect r = new Rect(clavier.nextInt(), clavier.nextInt());
        System.out.println(r.aire());
    }
}

record Rect(int l, int h) {
    int aire() { return l * h; }
}
