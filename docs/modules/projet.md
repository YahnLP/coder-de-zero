# Projet complet : page, API et base de données

**Objectif.** Assembler ce que tu as appris dans une application qui fonctionne sur ton ordinateur. À faire après [API et connexion](api.md).

## 1. Préparer

1. Installe [Node.js](https://nodejs.org/fr) (version 24 conseillée) et Git.
2. Récupère le parcours, puis installe les bibliothèques :

```
git clone https://github.com/YahnLP/coder-de-zero.git
cd coder-de-zero
npm ci
```

3. Lance le serveur et ouvre `http://localhost:3000` :

```
node exercices/projet/serveur.js
```

Tu modifies `exercices/projet/serveur.js` et `exercices/projet/public/index.html`. Arrête le serveur (Ctrl+C) et relance-le après chaque changement. Un avertissement sur SQLite peut s'afficher : il est sans gravité.

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### Trois étages

Une application complète se compose de trois parties, qui ne font pas le même métier. Comme au restaurant :

| Étage | Au restaurant | Rôle |
|---|---|---|
| la **page** | la salle | montrer, recueillir les demandes |
| l'**API** | le serveur et la cuisine | contrôler, décider |
| la **base** | la réserve | conserver |

Le trajet d'un ajout de livre :

1. la page envoie `POST /api/livres` avec le titre ;
2. l'API vérifie le titre ;
3. elle l'écrit dans la base ;
4. elle répond 201 ;
5. la page rafraîchit la liste.

La page **ne touche jamais la base** : elle est entre les mains de l'utilisateur, qui peut la modifier. Seule l'API est digne de confiance.

Quand quelque chose ne marche pas, cherche **à quel étage** : la requête est-elle partie ? L'API l'a-t-elle reçue ? La base a-t-elle changé ?

<div class="jeu-quiz" data-id="projetq1" data-bonne="0" data-oui="Oui : on peut appeler l&#x27;API sans la page." data-non="Que se passe-t-il si quelqu&#x27;un appelle l&#x27;API sans passer par la page ?">
<p><strong>À toi :</strong> qui doit vérifier qu&#x27;un titre n&#x27;est pas vide ?</p>
<button type="button" data-choix="0">Le serveur, même si la page le fait aussi</button>
<button type="button" data-choix="1">La page seulement</button>
<button type="button" data-choix="2">La base de données toute seule</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Une route Express

**Express** est une bibliothèque très répandue pour écrire un serveur en Node.js. Tu déclares des **routes** : « pour telle méthode et tel chemin, exécute cette fonction ».

```js
app.get("/api/livres/:id", (requete, reponse) => {
  reponse.status(200).json({ id: requete.params.id });
});
```

| Morceau | Sens |
|---|---|
| `app.get` | méthode `GET` (existent aussi `post`, `delete`) |
| `"/api/livres/:id"` | le chemin ; `:id` est une partie variable |
| `requete.params.id` | ce qui a été mis à la place de `:id` (un texte) |
| `requete.body` | le JSON envoyé, grâce à `express.json()` |
| `reponse.status(...)` | le code |
| `.json(...)` | le contenu |

Chaque route doit **répondre une fois**. Sans réponse, le client attend indéfiniment. Après un refus, écris `return` pour ne pas continuer.

<div class="jeu-quiz" data-id="projetq2" data-bonne="1" data-oui="Oui." data-non="Quelle méthode sert à créer ?">
<p><strong>À toi :</strong> quelle ligne crée une route pour ajouter un livre ?</p>
<button type="button" data-choix="0">app.get(&quot;/api/livres&quot;, ...)</button>
<button type="button" data-choix="1">app.post(&quot;/api/livres&quot;, ...)</button>
<button type="button" data-choix="2">app.use(&quot;/api/livres&quot;)</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Parler à la base

Node.js contient **SQLite**, une base de données qui tient dans un seul fichier. Tu retrouves le SQL des semaines 23 et 25.

```js
base.prepare("SELECT * FROM livres WHERE id = ?").get(id);   // une ligne
base.prepare("SELECT * FROM livres").all();                  // toutes
base.prepare("INSERT INTO livres (titre) VALUES (?)").run(titre);
```

| Méthode | Pour | Rend |
|---|---|---|
| `get` | chercher une ligne | un objet, ou `undefined` |
| `all` | lire plusieurs lignes | un tableau |
| `run` | modifier | des informations, dont `lastInsertRowid` |

`prepare` prépare la requête ; les valeurs sont fournies ensuite et prennent la place des `?`, dans l'ordre. Une apostrophe dans « L'Étranger » ne pose alors aucun problème, et l'injection SQL est impossible.

Les données sont dans le fichier : elles **survivent** au redémarrage du serveur.

<div class="jeu-quiz" data-id="projetq3" data-bonne="1" data-oui="Oui." data-non="Semaine 30.">
<p><strong>À toi :</strong> pourquoi utiliser ? plutôt que coller le titre dans le SQL ?</p>
<button type="button" data-choix="0">Pour aller plus vite</button>
<button type="button" data-choix="1">Pour éviter l&#x27;injection SQL</button>
<button type="button" data-choix="2">Pour écrire en majuscules</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

## 3. S'entraîner

Après chaque étape, lance `python verifier.py projet`. Puis colle le code affiché en bas de cette page.

### Exercice 1 : Lire la base

`GET /api/livres` renvoie les livres de la table `livres`, triés par id.

### Exercice 2 : Ajouter

`POST /api/livres` avec `{"titre": "..."}` : 201 et `{id, titre}`. Titre absent ou vide : 400. Le livre survit au redémarrage.

### Exercice 3 : Comptes

`POST /api/inscription` `{nom, mdp}` : 201 ; nom pris : 409 ; mot de passe de moins de 8 caractères : 400. `POST /api/connexion` : 200 et `{jeton}`, sinon 401. Utilise `scryptSync` avec un sel par compte ; crée les tables `comptes` et `sessions`.

### Exercice 4 : Prêts privés

Avec `Authorization: Bearer <jeton>`, sinon 401. `GET /api/prets` : ses prêts. `POST /api/prets` `{livre}` : 201 et `{id, livre}` ; livre inconnu : 404 ; déjà prêté : 409. `DELETE /api/prets/:id` : 204 ; 403 si ce n'est pas le sien ; 404 s'il n'existe pas.

### Exercice 5 : La page

Dans `public/index.html` : affiche les titres en `<li>` dans `#livres` avec `fetch`, puis envoie le formulaire sans recharger, vide le champ et rafraîchit la liste.

<details markdown="1">
<summary>Corrigé complet (après avoir essayé)</summary>

```javascript
const express = require("express");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");
const { randomUUID, randomBytes, scryptSync } = require("node:crypto"); // pour l'étape 3

function creerApp(cheminBase) {
  const base = new DatabaseSync(cheminBase);
  base.exec("CREATE TABLE IF NOT EXISTS livres (id INTEGER PRIMARY KEY, titre TEXT NOT NULL)");
  base.exec(
    "CREATE TABLE IF NOT EXISTS comptes " +
      "(nom TEXT PRIMARY KEY, sel TEXT NOT NULL, hache TEXT NOT NULL)",
  );
  base.exec("CREATE TABLE IF NOT EXISTS sessions (jeton TEXT PRIMARY KEY, nom TEXT NOT NULL)");
  base.exec(
    "CREATE TABLE IF NOT EXISTS prets " +
      "(id INTEGER PRIMARY KEY, livre INTEGER NOT NULL UNIQUE, nom TEXT NOT NULL)",
  );

  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "public")));

  app.get("/api/livres", (requete, reponse) => {
    reponse.json(base.prepare("SELECT id, titre FROM livres ORDER BY id").all());
  });

  app.post("/api/livres", (requete, reponse) => {
    const titre = requete.body?.titre;
    if (typeof titre !== "string" || titre.trim() === "")
      return reponse.status(400).json({ erreur: "titre manquant" });
    const { lastInsertRowid } = base.prepare("INSERT INTO livres (titre) VALUES (?)").run(titre);
    reponse.status(201).json({ id: Number(lastInsertRowid), titre });
  });

  const hacher = (mdp, sel) => scryptSync(mdp, sel, 32).toString("hex");

  app.post("/api/inscription", (requete, reponse) => {
    const { nom, mdp } = requete.body ?? {};
    if (typeof nom !== "string" || !nom || typeof mdp !== "string" || mdp.length < 8)
      return reponse.sendStatus(400);
    if (base.prepare("SELECT 1 FROM comptes WHERE nom = ?").get(nom))
      return reponse.sendStatus(409);
    const sel = randomBytes(16).toString("hex");
    base.prepare("INSERT INTO comptes VALUES (?, ?, ?)").run(nom, sel, hacher(mdp, sel));
    reponse.sendStatus(201);
  });

  app.post("/api/connexion", (requete, reponse) => {
    const { nom, mdp } = requete.body ?? {};
    const compte = base.prepare("SELECT * FROM comptes WHERE nom = ?").get(String(nom));
    if (!compte || hacher(String(mdp), compte.sel) !== compte.hache) return reponse.sendStatus(401);
    const jeton = randomUUID();
    base.prepare("INSERT INTO sessions VALUES (?, ?)").run(jeton, compte.nom);
    reponse.json({ jeton });
  });

  function connecte(requete, reponse, suite) {
    const jeton = (requete.get("Authorization") ?? "").replace("Bearer ", "");
    const session = base.prepare("SELECT nom FROM sessions WHERE jeton = ?").get(jeton);
    if (!session) return reponse.sendStatus(401);
    requete.nom = session.nom;
    suite();
  }

  app.get("/api/prets", connecte, (requete, reponse) => {
    reponse.json(
      base.prepare("SELECT id, livre FROM prets WHERE nom = ? ORDER BY id").all(requete.nom),
    );
  });

  app.post("/api/prets", connecte, (requete, reponse) => {
    const livre = requete.body?.livre;
    if (!base.prepare("SELECT 1 FROM livres WHERE id = ?").get(Number(livre)))
      return reponse.sendStatus(404);
    if (base.prepare("SELECT 1 FROM prets WHERE livre = ?").get(Number(livre)))
      return reponse.sendStatus(409);
    const { lastInsertRowid } = base
      .prepare("INSERT INTO prets (livre, nom) VALUES (?, ?)")
      .run(Number(livre), requete.nom);
    reponse.status(201).json({ id: Number(lastInsertRowid), livre: Number(livre) });
  });

  app.delete("/api/prets/:id", connecte, (requete, reponse) => {
    const pret = base.prepare("SELECT nom FROM prets WHERE id = ?").get(Number(requete.params.id));
    if (!pret) return reponse.sendStatus(404);
    if (pret.nom !== requete.nom) return reponse.sendStatus(403);
    base.prepare("DELETE FROM prets WHERE id = ?").run(Number(requete.params.id));
    reponse.sendStatus(204);
  });

  return app;
}

module.exports = creerApp;

if (require.main === module) {
  const port = process.env.PORT || 3000;
  creerApp(process.env.BASE || "bibliotheque.db").listen(port, () =>
    console.log("http://localhost:" + port),
  );
}
```

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Ma bibliothèque</title>
<h1>Ma bibliothèque</h1>
<form id="ajout">
  <input id="titre" aria-label="Titre">
  <button>Ajouter</button>
</form>
<ul id="livres"></ul>
<script>
  const liste = document.querySelector("#livres");
  const champ = document.querySelector("#titre");

  async function afficher() {
    const reponse = await fetch("/api/livres");
    const livres = await reponse.json();
    liste.replaceChildren(...livres.map((livre) => {
      const ligne = document.createElement("li");
      ligne.textContent = livre.titre; // jamais innerHTML
      return ligne;
    }));
  }

  document.querySelector("#ajout").addEventListener("submit", async (evenement) => {
    evenement.preventDefault();
    const reponse = await fetch("/api/livres", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titre: champ.value }),
    });
    if (reponse.ok) champ.value = "";
    await afficher();
  });

  afficher();
</script>
```

</details>

## 4. Créer

**Emballer avec Docker.** Ton application marche chez toi parce que Node.js y est installé, à la bonne version. Sur un autre ordinateur, rien ne le garantit. [Docker](https://docs.docker.com/get-started/) règle ce problème : il range l'application **et tout ce qu'il lui faut** dans une boîte, comme un plat livré avec ses couverts. Trois mots à connaître :

| Mot | Sens |
|---|---|
| `Dockerfile` | la recette : comment fabriquer la boîte |
| image | la boîte fabriquée, prête à être copiée |
| conteneur | une boîte en train de tourner |

Installe d'abord Docker. Puis, dans `exercices/projet`, crée un fichier `Dockerfile` :

```dockerfile
# Partir d'un petit Linux où Node.js est déjà installé
FROM node:24-slim
# Travailler dans le dossier /app de la boîte
WORKDIR /app
# Copier la liste des bibliothèques, puis les installer
COPY package.json ./
RUN npm install --omit=dev
# Copier ton code
COPY serveur.js ./
COPY public ./public
# Prévoir un dossier pour la base, et ne pas tourner en administrateur
RUN mkdir /data && chown node /data
ENV BASE=/data/bibliotheque.db
USER node
# Le serveur écoute sur le port 3000
EXPOSE 3000
# La commande lancée au démarrage
CMD ["node", "serveur.js"]
```

La première commande fabrique l'image, la seconde lance un conteneur :

```
docker build -t bibliotheque .
docker run -p 3000:3000 -v donnees:/data bibliotheque
```

`-p 3000:3000` relie le port de ton ordinateur à celui de la boîte. `-v donnees:/data` garde la base quand la boîte est remplacée. Ouvre ensuite `http://localhost:3000`.

**Vérifier à chaque envoi.** Un fichier mal écrit peut casser l'application sans que tu le voies. GitHub peut refaire la construction à ta place à chaque envoi : on appelle cela l'**intégration continue**. Copie le dossier du projet dans ton propre dépôt GitHub (sans la base ni `node_modules`). Ajoute `.github/workflows/essai.yml` : GitHub construira la boîte à chaque envoi et signalera un échec.

```yaml
name: essai
on: push
jobs:
  construire:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t bibliotheque .
```

Dans ce fichier, `on: push` veut dire « à chaque envoi », et `steps` est la liste des actions : récupérer le code, puis construire la boîte.

C'est le premier pas vers le **déploiement continu**, où l'application vérifiée est mise en ligne automatiquement. Mettre l'application en ligne demande en plus un hébergeur, HTTPS, une expiration des sessions et une limite des essais de connexion.

Ensuite, ajoute à la page l'inscription, la connexion et les prêts.

## 5. Se noter sur 20

| Critère | Points |
|---|---|
| Les cinq étapes réussies | 14 |
| Image Docker qui démarre | 3 |
| Inscription et prêts depuis la page | 3 |

On valide à partir de 14.
