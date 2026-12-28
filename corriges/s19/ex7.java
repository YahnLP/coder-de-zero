public class Main {
    public static void main(String[] args) {
        java.util.Scanner clavier = new java.util.Scanner(System.in);
        System.out.println(new Livre(clavier.nextLine(), clavier.nextLine()).decrire());
    }
}

class Document {
    protected String titre;
    Document(String titre) { this.titre = titre; }
    String decrire() { return titre; }
}
class Livre extends Document {
    private String auteur;
    Livre(String titre, String auteur) { super(titre); this.auteur = auteur; }
    @Override
    String decrire() { return super.decrire() + " par " + auteur; }
}
