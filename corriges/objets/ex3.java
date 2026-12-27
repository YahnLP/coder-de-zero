public class Main {
    public static void main(String[] args) {
        Voiture v = new Voiture();
        System.out.println(v.etat());
        v.demarrer();
        System.out.println(v.etat());
    }
}

class Moteur {
    private boolean tourne;
    void demarrer() { tourne = true; }
    boolean tourne() { return tourne; }
}
class Voiture {
    private final Moteur moteur = new Moteur();
    void demarrer() { moteur.demarrer(); }
    String etat() { return moteur.tourne() ? "en route" : "arrêtée"; }
}
