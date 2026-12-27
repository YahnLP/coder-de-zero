import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        Document d = clavier.next().equals("roman") ? new Roman() : new Revue();
        System.out.println(d.duree());
    }
}

interface Document { int duree(); }
class Roman implements Document { public int duree() { return 21; } }
class Revue implements Document { public int duree() { return 7; } }
