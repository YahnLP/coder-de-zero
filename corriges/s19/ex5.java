import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        for (String mot : clavier.nextLine().split(" ")) {
            Animal animal = mot.equals("chat") ? new Chat() : new Chien();
            System.out.println(animal.cri());
        }
    }
}

abstract class Animal {
    abstract String cri();
}

class Chat extends Animal {
    @Override
    String cri() {
        return "miaou";
    }
}

class Chien extends Animal {
    @Override
    String cri() {
        return "ouaf";
    }
}
