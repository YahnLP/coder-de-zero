public class Main {
    public static void main(String[] args) {
        Animal a = new Chien();
        System.out.println(a.cri());
    }
}

class Animal {
    String cri() { return "..."; }
}
class Chien extends Animal {
    @Override
    String cri() { return "Ouaf"; }
}
