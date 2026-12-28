public class Main {
    static class Heros {
        String nom;
        int vie;

        Heros(String nom, int vie) {
            this.nom = nom;
            this.vie = vie;
        }

        void frapper(Heros cible, int force) {
            cible.vie -= force;
            System.out.println(nom + " frappe " + cible.nom + " : " + cible.vie);
        }
    }

    public static void main(String[] args) {
        Heros aria = new Heros("Aria", 30);
        Heros borg = new Heros("Borg", 40);
        while (aria.vie > 0 && borg.vie > 0) {
            aria.frapper(borg, 9);
            if (borg.vie > 0) {
                borg.frapper(aria, 7);
            }
        }
    }
}
