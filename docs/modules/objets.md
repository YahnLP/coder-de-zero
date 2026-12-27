# La programmation orientée objet (POO)

**Objectif.** Regrouper des données et des actions dans des objets, et savoir quand hériter ou assembler. Semaine obligatoire, entre la [semaine 19](../semaines/s19.md) et la [semaine 20](../semaines/s20.md).

## 1. Prévoir

Joue d'abord la [mission : la télécommande universelle](../genie/objets.html).

## 2. Comprendre

Cinq petites étapes. Réponds à la question pour ouvrir la suivante.

<div class="jeu-etape" markdown="1">

### Une classe, des objets

Pense à un formulaire d'inscription vierge et à tous ceux qui ont été remplis. Le modèle vierge est la **classe** ; chaque formulaire rempli est un **objet**.

Une classe décrit ce qu'un type de chose **sait** (ses données, les *attributs*) et ce qu'il **fait** (ses *méthodes*). La même idée s'écrit dans de nombreux langages :

**Java**

```java
class Lampe {
    boolean allumee = true;
    void eteindre() { allumee = false; }
}
```

**Python**

```python
class Lampe:
    def __init__(self):
        self.allumee = True
    def eteindre(self):
        self.allumee = False
```

**JavaScript**

```javascript
class Lampe {
  allumee = true;
  eteindre() { this.allumee = false; }
}
```

En Python, `__init__` prépare chaque nouvel objet, et `self` désigne **l'objet concerné**. JavaScript l'appelle `this`.

<figure class="graphe diagramme">
<svg viewBox="0 0 340 100" role="img" aria-label="Une classe et deux objets">
<rect x="110" y="4" width="120" height="36" rx="8"/><text x="170.0" y="27.0">classe Lampe</text>
<path d="M140 42L80 60M88 62L80 60L85 54"/>
<path d="M200 42L260 60M255 54L260 60L252 62"/>
<rect x="20" y="62" width="130" height="36" rx="8"/><text x="85.0" y="85.0">lampe a</text>
<rect x="190" y="62" width="130" height="36" rx="8"/><text x="255.0" y="85.0">lampe b</text>
</svg>
</figure>

Éteindre une lampe n'éteint pas les autres : chaque objet a son propre état.

<div class="jeu-quiz" data-id="objq1" data-bonne="0" data-oui="Oui : a et b sont deux objets distincts." data-non="Quel objet a-t-on éteint ?">
<p><strong>À toi :</strong> qu'affiche ce programme ?</p>
<pre><code>class Lampe:
    def __init__(self):
        self.allumee = True
    def eteindre(self):
        self.allumee = False
a = Lampe()
b = Lampe()
a.eteindre()
print(b.allumee)</code></pre>
<button type="button" data-choix="0"><code>True</code></button>
<button type="button" data-choix="1"><code>False</code></button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### L'objet garde ses règles

Sur un distributeur de billets, on ne plonge pas la main dans le coffre : on passe par les boutons, qui vérifient ce qu'on a le droit de faire.

L'**encapsulation** applique ce principe : on ne modifie les données d'un objet que par ses **méthodes**, qui refusent ce qui n'a pas de sens.

```python
class Compte:
    def __init__(self):
        self._solde = 0

    def retirer(self, montant):
        if montant <= 0 or montant > self._solde:
            return False
        self._solde -= montant
        return True

c = Compte()
print(c.retirer(50))     # False : solde insuffisant
```

`or` veut dire « ou ».

| Langage | Comment protéger |
|---|---|
| Java | `private`, imposé par le compilateur |
| Python | un nom commençant par `_`, une convention entre programmeurs |

**L'intérêt :** la règle est écrite à un seul endroit. Personne ne peut l'oublier.

<div class="jeu-quiz" data-id="objq2" data-bonne="0" data-oui="Oui : la méthode vérifie avant de modifier." data-non="Que ferait un montant négatif écrit directement ?">
<p><strong>À toi :</strong> pourquoi ne pas modifier le solde d'un compte directement ?</p>
<button type="button" data-choix="0">Pour que les règles soient toujours appliquées</button>
<button type="button" data-choix="1">Pour écrire moins de code</button>
<button type="button" data-choix="2">Parce que c&#x27;est plus lent</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Hériter

Deux classes partagent parfois l'essentiel. Plutôt que de recopier, l'une peut **hériter** de l'autre : elle reçoit tout ce que sait faire la première, puis **ajoute** ou **redéfinit**.

```javascript
class Animal {
  respire() { return "oui"; }
  cri() { return "..."; }
}
class Chien extends Animal {
  cri() { return "Ouaf"; }
}

const rex = new Chien();
console.log(rex.respire());    // oui : hérité
console.log(rex.cri());        // Ouaf : redéfini
```

`extends` signifie « étend ». `Chien` n'a pas écrit `respire`, il l'a pourtant.

<figure class="graphe diagramme">
<svg viewBox="0 0 340 106" role="img" aria-label="Chien et Chat héritent d&#x27;Animal">
<rect x="100" y="4" width="140" height="36" rx="8"/><text x="170.0" y="27.0">Animal</text>
<path d="M80 66L140 42M132 41L140 42L135 48"/>
<path d="M260 66L200 42M205 48L200 42L208 41"/>
<rect x="20" y="68" width="130" height="36" rx="8"/><text x="85.0" y="91.0">Chien</text>
<rect x="190" y="68" width="130" height="36" rx="8"/><text x="255.0" y="91.0">Chat</text>
<text x="170" y="70" class="petit">est un</text>
</svg>
</figure>

**Le test à faire avant d'hériter :** peut-on dire « un X **est un** Y » ? Un chien est un animal : oui. Une voiture est un moteur : non.

<div class="jeu-quiz" data-id="objq3" data-bonne="0" data-oui="Oui : respire est hérité, cri est redéfini." data-non="Chien redéfinit une seule des deux méthodes.">
<p><strong>À toi :</strong> qu'affiche ce programme ?</p>
<pre><code>class Animal {
  respire() { return &quot;oui&quot;; }
  cri() { return &quot;...&quot;; }
}
class Chien extends Animal {
  cri() { return &quot;Ouaf&quot;; }
}
const c = new Chien();
console.log(c.respire(), c.cri());</code></pre>
<button type="button" data-choix="0"><code>oui Ouaf</code></button>
<button type="button" data-choix="1"><code>oui ...</code></button>
<button type="button" data-choix="2"><code>Ouaf</code></button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Même ordre, réponses différentes

Tu appuies sur « marche » : la télévision s'allume, la chaîne hi-fi joue. La télécommande n'a pas besoin de savoir comment chaque appareil s'y prend.

C'est le **polymorphisme** (« plusieurs formes ») : on donne le même ordre à des objets différents, et chacun répond à sa façon.

```javascript
class Chien { cri() { return "Ouaf"; } }
class Chat  { cri() { return "Miaou"; } }

for (const animal of [new Chien(), new Chat()]) {
  console.log(animal.cri());
}
```

L'affichage est `Ouaf`, puis `Miaou`.

La boucle n'a aucun `if` pour reconnaître l'animal. Ajouter une vache demande d'écrire une classe `Vache`, sans toucher à la boucle.

<figure class="graphe diagramme">
<svg viewBox="0 0 340 100" role="img" aria-label="Le même ordre, chacun répond à sa façon">
<rect x="2" y="32" width="110" height="36" rx="8"/><text x="57.0" y="55.0">éteins-toi</text>
<path d="M116 44L190 18M182 16L190 18L185 24"/>
<path d="M116 56L190 82M185 76L190 82L182 84"/>
<rect x="194" y="2" width="144" height="36" rx="8"/><text x="266.0" y="25.0">lampe : lumière</text>
<rect x="194" y="66" width="144" height="36" rx="8"/><text x="266.0" y="89.0">radio : son</text>
</svg>
</figure>

Tu as vu la même idée avec les interfaces en semaine 19.

<div class="jeu-quiz" data-id="objq4" data-bonne="0" data-oui="Oui : chaque objet répond à sa façon." data-non="Regarde l&#x27;ordre dans la liste.">
<p><strong>À toi :</strong> qu'affiche ce programme ?</p>
<pre><code>class Chat:
    def cri(self):
        return &quot;Miaou&quot;
class Chien:
    def cri(self):
        return &quot;Ouaf&quot;
for a in [Chien(), Chat()]:
    print(a.cri())</code></pre>
<button type="button" data-choix="0"><code>Ouaf puis Miaou</code></button>
<button type="button" data-choix="1"><code>Miaou puis Ouaf</code></button>
<button type="button" data-choix="2"><code>Ouaf puis Ouaf</code></button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Hériter ou assembler ?

Il y a deux façons de réutiliser une classe.

| Relation | On dit | Exemple |
|---|---|---|
| héritage | « **est un** » | un livre audio est un livre |
| composition | « **a un** » | une voiture a un moteur |

En composition, un objet en **contient** un autre et lui demande de faire sa part :

```python
class Moteur:
    def demarrer(self):
        return "vroum"

class Voiture:
    def __init__(self):
        self.moteur = Moteur()

    def partir(self):
        return self.moteur.demarrer()

print(Voiture().partir())     # vroum
```

<figure class="graphe diagramme">
<svg viewBox="0 0 340 80" role="img" aria-label="Une voiture contient un moteur">
<rect x="60" y="4" width="220" height="72" rx="8"/>
<text x="170" y="24">Voiture (a un)</text>
<rect x="100" y="34" width="140" height="32" rx="8"/><text x="170.0" y="55.0">Moteur</text>
</svg>
</figure>

L'héritage lie fortement deux classes : un changement dans la mère se répercute sur toutes les filles. La composition permet de remplacer une pièce, par exemple un moteur électrique. **Dans le doute, compose.**

<div class="jeu-quiz" data-id="objq5" data-bonne="1" data-oui="Oui : « est un »." data-non="Cherche la phrase avec « est un ».">
<p><strong>À toi :</strong> laquelle de ces relations appelle un héritage ?</p>
<button type="button" data-choix="0">Un livre a des pages</button>
<button type="button" data-choix="1">Un roman est un livre</button>
<button type="button" data-choix="2">Une école a des élèves</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

### Erreurs fréquentes

| Ce que tu vois | Cause probable |
|---|---|
| Une suite de `if` sur le type | chaque classe devrait avoir sa méthode |
| `missing 1 required positional argument` | `self` oublié en Python |
| Héritage à quatre étages | une composition serait plus simple |

## 3. S'entraîner

Les exercices 1 à 4 se font **en Python ou en Java** : une seule version réussie valide l'exercice. Le bouton « Coder ici, dans la page » ouvre la version Python.

Sur ton ordinateur, vérifie avec :

```
python verifier.py objets
```

### Exercice 1 : Héritage : redéfinir

En Python : dans la page, ou `exercices/objets/ex1.py`. En Java : `exercices/objets/ex1.java`. `Chien` hérite d'`Animal`. Redéfinis `cri()` pour qu'il réponde `Ouaf`.

Le programme affiche

```
Ouaf
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

**Python**

```python
class Animal:
    def cri(self):
        return "..."

class Chien(Animal):
    def cri(self):
        return "Ouaf"

animal = Chien()
print(animal.cri())
```

**Java**

```java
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
```

</details>

### Exercice 2 : Héritage : réutiliser

En Python : dans la page, ou `exercices/objets/ex2.py`. En Java : `exercices/objets/ex2.java`. La description d'un livre doit être `titre par auteur`. Réutilise celle du document avec `super.decrire()`.

Avec la saisie

```
Dune
Herbert
```

le programme affiche

```
Dune par Herbert
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

**Python**

```python
class Document:
    def __init__(self, titre):
        self.titre = titre

    def decrire(self):
        return self.titre

class Livre(Document):
    def __init__(self, titre, auteur):
        super().__init__(titre)
        self.auteur = auteur

    def decrire(self):
        return super().decrire() + " par " + self.auteur

titre = input()
auteur = input()
print(Livre(titre, auteur).decrire())
```

**Java**

```java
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
```

</details>

### Exercice 3 : Composition

En Python : dans la page, ou `exercices/objets/ex3.py`. En Java : `exercices/objets/ex3.java`. Une voiture **a** un moteur. Complète `demarrer()` et `etat()` en t'appuyant sur lui : `arrêtée` puis `en route`.

Le programme affiche

```
arrêtée
en route
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

**Python**

```python
class Moteur:
    def __init__(self):
        self._tourne = False

    def demarrer(self):
        self._tourne = True

    def tourne(self):
        return self._tourne

class Voiture:
    def __init__(self):
        self._moteur = Moteur()

    def demarrer(self):
        self._moteur.demarrer()

    def etat(self):
        return "en route" if self._moteur.tourne() else "arrêtée"

v = Voiture()
print(v.etat())
v.demarrer()
print(v.etat())
```

**Java**

```java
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
```

</details>

### Exercice 4 : Polymorphisme

En Python : dans la page, ou `exercices/objets/ex4.py`. En Java : `exercices/objets/ex4.java`. Écris l'aire du carré. La boucle qui additionne ne doit pas changer.

Avec la saisie

```
4
```

le programme affiche

```
22
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

**Python**

```python
class Rectangle:
    def __init__(self, largeur, hauteur):
        self.largeur = largeur
        self.hauteur = hauteur

    def aire(self):
        return self.largeur * self.hauteur

class Carre:
    def __init__(self, cote):
        self.cote = cote

    def aire(self):
        return self.cote * self.cote

formes = [Rectangle(2, 3), Carre(int(input()))]
total = 0
for forme in formes:
    total += forme.aire()
print(total)
```

**Java**

```java
public class Main {
    public static void main(String[] args) {
        java.util.Scanner clavier = new java.util.Scanner(System.in);
        int c = clavier.nextInt();
        Forme[] formes = { new Rectangle(2, 3), new Carre(c) };
        int total = 0;
        for (Forme x : formes) total += x.aire();
        System.out.println(total);
    }
}

interface Forme { int aire(); }
record Rectangle(int l, int h) implements Forme {
    public int aire() { return l * h; }
}
record Carre(int c) implements Forme {
    public int aire() { return c * c; }
}
```

</details>

### Exercice 5 : La même idée en Python

`exercices/objets/ex5.py`. Un dépôt nul ou négatif doit être refusé par l'objet. En Python, `self` désigne l'objet lui-même.

Avec la saisie

```
50 -10 5
```

le programme affiche

```
55
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```python
class Compte:
    def __init__(self):
        self.solde = 0

    def deposer(self, montant):
        if montant > 0:
            self.solde += montant

c = Compte()
for x in input().split():
    c.deposer(int(x))
print(c.solde)
```

</details>

### Exercice 6 : La même idée en JavaScript

`exercices/objets/ex6.js`. Fais répondre `Miaou` au chat, sans toucher à `parler()`.

Le programme affiche

```
Tigrou : Miaou
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```javascript
class Animal {
  constructor(nom) { this.nom = nom; }
  cri() { return "..."; }
  parler() { return this.nom + " : " + this.cri(); }
}

class Chat extends Animal {
  cri() { return "Miaou"; }
}

console.log(new Chat("Tigrou").parler());
```

</details>

## 4. Créer

Un zoo ou un parc de véhicules dans le langage de ton choix : au moins trois classes, un héritage, une composition, et une boucle qui donne le même ordre à tous. Écris trois tests avant le code. Ajoute ensuite une quatrième classe sans modifier la boucle.

## 5. Se noter sur 20

| Critère | Points |
|---|---|
| Exercices réussis au correcteur | 10 |
| Projet : la quatrième classe s'ajoute sans toucher à la boucle | 6 |
| Explication : « est un » ou « a un » | 4 |

On valide à partir de 14, avec la mission réussie.
