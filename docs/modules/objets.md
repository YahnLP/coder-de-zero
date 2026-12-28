# La programmation orientée objet (POO)

**Objectif.** Regrouper des données et des actions dans des objets, et savoir quand hériter ou assembler. Semaine obligatoire, entre la [semaine 19](../semaines/s19.md) et la [semaine 20](../semaines/s20.md).

## 1. Prévoir

Sans connaître encore la syntaxe, lis ce programme et devine ce qu'il affiche. La leçon explique ensuite chaque ligne.

```python
class Compteur:
    def __init__(self):
        self.total = 0

    def ajouter(self):
        self.total = self.total + 1

a = Compteur()
b = Compteur()
a.ajouter()
a.ajouter()
print(a.total, b.total)
```

<details markdown="1">
<summary>Résultat</summary>

```
2 0
```

`a` et `b` sont deux compteurs distincts : ajouter à `a` ne change pas `b`.

</details>

## 2. Comprendre

Huit petites étapes. Réponds à la question pour ouvrir la suivante.

<div class="jeu-etape" markdown="1">

### Une classe, des objets

Pense à un formulaire d'inscription vierge et à tous ceux qui ont été remplis. Le modèle vierge est la **classe** ; chaque formulaire rempli est un **objet**.

<figure class="graphe diagramme">
<svg viewBox="0 0 360 163" role="img" aria-label="La classe. Un moule, plusieurs objets indépendants.">
<rect class="ombre" x="95" y="7" width="170" height="46" rx="23"/><rect class="b question" x="95" y="4" width="170" height="46" rx="23"/><text class="t sur-question" x="180" y="25">classe Lampe</text><text class="petit sur-question" x="180" y="42">le moule</text><rect class="ombre" x="8" y="109" width="156" height="46" rx="9"/><rect class="b donnee" x="8" y="106" width="156" height="46" rx="9"/><text class="t sur-donnee" x="86" y="127">lampe a</text><text class="petit sur-donnee" x="86" y="144">objet</text><path class="f " d="M145 53L91.3 98.5"/><path class="pointe " d="M86 103L88.4 95.0L94.2 101.9Z"/><rect class="ombre" x="196" y="109" width="156" height="46" rx="9"/><rect class="b donnee" x="196" y="106" width="156" height="46" rx="9"/><text class="t sur-donnee" x="274" y="127">lampe b</text><text class="petit sur-donnee" x="274" y="144">objet</text><path class="f " d="M215 53L268.7 98.5"/><path class="pointe " d="M274 103L265.8 101.9L271.6 95.0Z"/>
</svg>
<figcaption><strong>Figure 1. La classe</strong> <span>Un moule, plusieurs objets indépendants.</span></figcaption>
</figure>

| Mot | Sens | Pour une lampe |
|---|---|---|
| **classe** | le modèle | `Lampe` |
| **objet** | un exemplaire fabriqué avec ce modèle | la lampe du salon |
| **attribut** | une donnée que l'objet garde | `allumee` |
| **méthode** | une fonction qui appartient à la classe | `eteindre` |

Chaque objet a **ses propres valeurs** : éteindre une lampe n'éteint pas les autres.

<div class="jeu-quiz" data-id="objq6" data-bonne="1" data-oui="Oui : c&#x27;est une donnée gardée par l&#x27;objet." data-non="Est-ce une donnée ou une action ?">
<p><strong>À toi :</strong> dans une classe <code>Chien</code>, le nom de chaque chien est :</p>
<button type="button" data-choix="0">une méthode</button>
<button type="button" data-choix="1">un attribut</button>
<button type="button" data-choix="2">une classe</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Écrire une classe en Python : `__init__` et `self`

On construit la classe en trois temps.

**1. Fabriquer un objet.** On écrit le nom de la classe suivi de parenthèses.

```python
class Lampe:
    pass                  # classe vide pour l'instant

salon = Lampe()           # un objet
```

**2. `__init__` : préparer l'objet neuf.** C'est une méthode au nom réservé (deux tirets bas de chaque côté). Python l'appelle **tout seul** au moment de `Lampe(...)`. On y crée les attributs. On l'appelle le **constructeur**.

**3. `self` : « l'objet dont on parle ».** C'est le premier paramètre de chaque méthode. Tu **ne le donnes pas** à l'appel : Python le remplit avec l'objet placé avant le point.

```python
class Lampe:
    def __init__(self, piece):
        self.piece = piece            # attribut : gardé dans l'objet
        self.allumee = True

    def eteindre(self):
        self.allumee = False

salon = Lampe("salon")                # self = salon, piece = "salon"
cuisine = Lampe("cuisine")            # self = cuisine
salon.eteindre()                      # self = salon
print(salon.allumee, cuisine.allumee)   # False True
```

| Tu écris | Python fait |
|---|---|
| `Lampe("salon")` | crée un objet vide, puis `__init__(objet, "salon")` |
| `salon.eteindre()` | `Lampe.eteindre(salon)` |

**Sans `self.`**, `allumee = False` ne créerait qu'une variable locale, perdue à la fin de la méthode.

<div class="jeu-quiz" data-id="objq7" data-bonne="1" data-oui="Oui : l&#x27;objet placé avant le point." data-non="Regarde ce qui est écrit avant le point.">
<p><strong>À toi :</strong> dans <code>salon.eteindre()</code>, que vaut <code>self</code> ?</p>
<button type="button" data-choix="0">la classe Lampe</button>
<button type="button" data-choix="1">l'objet salon</button>
<button type="button" data-choix="2">rien, il faut le donner</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### La même classe dans trois langages

L'idée est identique partout ; seule l'écriture change.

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

| Idée | Python | Java | JavaScript |
|---|---|---|---|
| préparer l'objet | `__init__` | le constructeur, au nom de la classe | `constructor` |
| l'objet en cours | `self` | `this` (souvent sous-entendu) | `this` |
| créer | `Lampe()` | `new Lampe()` | `new Lampe()` |

Ici, la valeur de départ est toujours la même : Java et JavaScript l'écrivent directement sur la ligne de l'attribut.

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
<svg viewBox="0 0 360 163" role="img" aria-label="L&#x27;héritage. Une classe fille reprend ce que sa mère sait faire.">
<rect class="ombre" x="95" y="7" width="170" height="46" rx="23"/><rect class="b question" x="95" y="4" width="170" height="46" rx="23"/><text class="t sur-question" x="180" y="25">Animal</text><text class="petit sur-question" x="180" y="42">classe mère</text><rect class="ombre" x="8" y="109" width="156" height="46" rx="9"/><rect class="b donnee" x="8" y="106" width="156" height="46" rx="9"/><text class="t sur-donnee" x="86" y="127">Chien</text><text class="petit sur-donnee" x="86" y="144">classe fille</text><path class="f " d="M86 103L139.7 57.5"/><path class="pointe " d="M145 53L142.6 61.0L136.8 54.1Z"/><rect class="ombre" x="196" y="109" width="156" height="46" rx="9"/><rect class="b donnee" x="196" y="106" width="156" height="46" rx="9"/><text class="t sur-donnee" x="274" y="127">Chat</text><text class="petit sur-donnee" x="274" y="144">classe fille</text><path class="f " d="M274 103L220.3 57.5"/><path class="pointe " d="M215 53L223.2 54.1L217.4 61.0Z"/><text class="petit accent" x="180" y="86">est un</text>
</svg>
<figcaption><strong>Figure 2. L&#x27;héritage</strong> <span>Une classe fille reprend ce que sa mère sait faire.</span></figcaption>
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
<svg viewBox="0 0 360 163" role="img" aria-label="Le polymorphisme. Le même ordre, une réponse propre à chaque objet.">
<rect class="ombre" x="95" y="7" width="170" height="46" rx="9"/><rect class="b action" x="95" y="4" width="170" height="46" rx="9"/><text class="t sur-action" x="180" y="25">&quot;éteins-toi&quot;</text><text class="petit sur-action" x="180" y="42">le même ordre</text><rect class="ombre" x="8" y="109" width="156" height="46" rx="9"/><rect class="b sortie" x="8" y="106" width="156" height="46" rx="9"/><text class="t sur-sortie" x="86" y="127">lumière</text><text class="petit sur-sortie" x="86" y="144">la lampe</text><path class="f " d="M145 53L91.3 98.5"/><path class="pointe " d="M86 103L88.4 95.0L94.2 101.9Z"/><rect class="ombre" x="196" y="109" width="156" height="46" rx="9"/><rect class="b sortie" x="196" y="106" width="156" height="46" rx="9"/><text class="t sur-sortie" x="274" y="127">son</text><text class="petit sur-sortie" x="274" y="144">la radio</text><path class="f " d="M215 53L268.7 98.5"/><path class="pointe " d="M274 103L265.8 101.9L271.6 95.0Z"/>
</svg>
<figcaption><strong>Figure 3. Le polymorphisme</strong> <span>Le même ordre, une réponse propre à chaque objet.</span></figcaption>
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
<svg viewBox="0 0 360 110" role="img" aria-label="La composition. Une voiture n&#x27;est pas un moteur : elle en a un.">
<rect class="cadre" x="6" y="6" width="348" height="98" rx="14"/><text class="t gras" x="180" y="30">Voiture</text><rect class="ombre" x="26" y="47" width="308" height="40" rx="9"/><rect class="b donnee" x="26" y="44" width="308" height="40" rx="9"/><text class="t sur-donnee" x="180" y="69">Moteur</text>
</svg>
<figcaption><strong>Figure 4. La composition</strong> <span>Une voiture n&#x27;est pas un moteur : elle en a un.</span></figcaption>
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

<div class="jeu-etape" markdown="1">

### Afficher un objet, et l'écrire plus court

La méthode `__str__` dit comment afficher un objet.

```python
class Livre:
    def __init__(self, titre):
        self.titre = titre

    def __str__(self):
        return f"Livre : {self.titre}"

print(Livre("Dune"))          # Livre : Dune
```

Pour une classe qui sert surtout à ranger des données, `@dataclass` écrit `__init__` à ta place.

```python
from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

print(Point(1, 2))            # Point(x=1, y=2)
```

`x: int` est une **annotation de type** : elle indique le type attendu. Python ne le vérifie pas lui-même.

Enfin, `@staticmethod` marque une méthode qui ne lit aucun objet : elle n'a pas de `self`.

<div class="jeu-quiz" data-id="objq8" data-bonne="1" data-oui="Oui : print l&#x27;appelle pour obtenir le texte." data-non="Regarde ce qu&#x27;elle renvoie.">
<p><strong>À toi :</strong> à quoi sert <code>__str__</code> ?</p>
<button type="button" data-choix="0">à créer l'objet</button>
<button type="button" data-choix="1">à choisir le texte affiché</button>
<button type="button" data-choix="2">à détruire l'objet</button>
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

Les exercices 1 à 4 se font **en Python ou en Java** : une seule version réussie valide l'exercice. Le bouton « Coder ici, dans la page » ouvre un éditeur : choisis Python ou Java dans la liste au-dessus du code.

Sur ton ordinateur, vérifie avec :

```
python verifier.py objets
```

### Exercice 1 : Héritage : redéfinir

Dans la page, en Python ou en Java (ou sur ton ordinateur : `exercices/objets/ex1.py`, `exercices/objets/ex1.java`). `Chien` hérite d'`Animal`. Redéfinis `cri()` pour qu'il réponde `Ouaf`.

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

Dans la page, en Python ou en Java (ou sur ton ordinateur : `exercices/objets/ex2.py`, `exercices/objets/ex2.java`). La description d'un livre doit être `titre par auteur`. Réutilise celle du document avec `super.decrire()`.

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

Dans la page, en Python ou en Java (ou sur ton ordinateur : `exercices/objets/ex3.py`, `exercices/objets/ex3.java`). Une voiture **a** un moteur. Complète `demarrer()` et `etat()` en t'appuyant sur lui : `arrêtée` puis `en route`.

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

Dans la page, en Python ou en Java (ou sur ton ordinateur : `exercices/objets/ex4.py`, `exercices/objets/ex4.java`). Écris l'aire du carré. La boucle qui additionne ne doit pas changer.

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

### Exercice 7 : Afficher un livre

Écris la classe `Livre(titre, pages)` avec `__init__` et `__str__`. Lis le titre puis le nombre de pages, et affiche l'objet avec `print`, au format `Dune (600 pages)`.

Avec la saisie

```
Dune
600
```

le programme affiche

```
Dune (600 pages)
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```python
class Livre:
    def __init__(self, titre, pages):
        self.titre = titre
        self.pages = pages

    def __str__(self):
        return f"{self.titre} ({self.pages} pages)"


print(Livre(input(), int(input())))
```

</details>

## 4. Créer

**D'abord la mission finale.** Maintenant que tu sais ce qu'est un objet, joue la [télécommande universelle](../genie/objets.html) : elle est demandée pour valider cette semaine.

**Puis ton projet.** Un zoo ou un parc de véhicules dans le langage de ton choix : au moins trois classes, un héritage, une composition, et une boucle qui donne le même ordre à tous. Écris trois tests avant le code. Ajoute ensuite une quatrième classe sans modifier la boucle.

## 5. Se noter sur 20

| Critère | Points |
|---|---|
| Exercices réussis au correcteur | 10 |
| Projet : la quatrième classe s'ajoute sans toucher à la boucle | 6 |
| [Charte du développeur](../charte.md) respectée | 2 |
| Explication : « est un » ou « a un » | 2 |

On valide à partir de 14, avec la mission réussie.
