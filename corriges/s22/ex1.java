public class Main {
    static int ttc(int ht) { return ht + ht * 20 / 100; }

    public static void main(String[] args) {
        var c = new java.util.Scanner(System.in);
        System.out.println(ttc(c.nextInt()));
        System.out.println(ttc(c.nextInt()));
    }
}
