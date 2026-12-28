# Une API avec connexion

**Objectif.** Écrire le côté serveur : répondre, créer, supprimer, reconnaître les personnes et protéger leurs données.

## 2. Comprendre

Réponds à la question pour ouvrir l'étape suivante.

<div class="jeu-etape" markdown="1">

### Qu'est-ce qu'une API ?

Au restaurant, tu n'entres pas dans la cuisine. Tu parles au **serveur** : tu commandes un plat de la carte, il transmet, puis il revient avec l'assiette, ou avec « il n'y en a plus ».

Une **API** (*interface de programmation*) joue ce rôle entre deux programmes. C'est la liste des demandes qu'un programme accepte, et des réponses qu'il rend.

- Le **client** demande : une page web, une application sur ton téléphone.
- Le **serveur** répond : un programme qui tourne sur un autre ordinateur et garde les données.

<figure class="graphe diagramme">
<svg viewBox="0 0 360 116" role="img" aria-label="Le client et le serveur. Le client demande, le serveur contrôle puis répond. Il est seul à toucher aux données.">
<rect class="ombre" x="4" y="17" width="96" height="70" rx="9"/><rect class="b action" x="4" y="14" width="96" height="70" rx="9"/><text class="t sur-action" x="52" y="47">client</text><text class="petit sur-action" x="52" y="76">téléphone</text><rect class="ombre" x="146" y="17" width="96" height="70" rx="9"/><rect class="b neutre" x="146" y="14" width="96" height="70" rx="9"/><text class="t sur-neutre" x="194" y="47">serveur</text><text class="petit sur-neutre" x="194" y="76">ton API</text><rect class="ombre" x="288" y="17" width="68" height="70" rx="9"/><rect class="b donnee" x="288" y="14" width="68" height="70" rx="9"/><text class="t sur-donnee" x="322" y="47">base</text><text class="petit sur-donnee" x="322" y="76">données</text><path class="f " d="M104 36L135.0 36.0"/><path class="pointe " d="M142 36L135.0 40.5L135.0 31.5Z"/><path class="f " d="M142 64L111.0 64.0"/><path class="pointe " d="M104 64L111.0 59.5L111.0 68.5Z"/><path class="f " d="M246 36L277.0 36.0"/><path class="pointe " d="M284 36L277.0 40.5L277.0 31.5Z"/><path class="f " d="M284 64L253.0 64.0"/><path class="pointe " d="M246 64L253.0 59.5L253.0 68.5Z"/><text class="petit accent" x="123" y="104">requête puis réponse</text>
</svg>
<figcaption><strong>Figure 1. Le client et le serveur</strong> <span>Le client demande, le serveur contrôle puis répond. Il est seul à toucher aux données.</span></figcaption>
</figure>

Tu en utilises tous les jours. Une application météo ne mesure rien elle-même : elle demande « quel temps à Dax ? » à un serveur, qui répond avec des données, que l'application dessine.

**Pourquoi ne pas lire la base directement ?** Parce que le serveur **contrôle** chaque demande : qui la fait, si elle a du sens, ce qu'elle a le droit de voir.

Dans ce module, **c'est toi qui écris le serveur**.

<div class="jeu-quiz" data-id="apiq7" data-bonne="0" data-oui="Oui : elle demande, elle est le client." data-non="Qui pose la question ?">
<p><strong>À toi :</strong> sur ton téléphone, l'application météo est :</p>
<button type="button" data-choix="0">le client</button>
<button type="button" data-choix="1">le serveur</button>
<button type="button" data-choix="2">la base de données</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### La requête : ce que le client demande

Le client envoie une **requête**. Elle contient toujours une **méthode** (l'intention) et une **adresse** (ce qu'elle vise).

| Méthode | Intention | Exemple | En français |
|---|---|---|---|
| `GET` | lire | `GET /livres` | donne-moi les livres |
| `POST` | créer | `POST /livres` | ajoute ce livre |
| `PUT` | remplacer | `PUT /livres/2` | remplace le livre 2 |
| `DELETE` | supprimer | `DELETE /livres/2` | retire le livre 2 |

L'adresse complète se découpe ainsi :

```
https://bibli.example/livres/2
        └─ le serveur ─┘└ chemin ┘
```

Certaines requêtes emportent un **contenu**, écrit en **JSON** (des données sous forme de texte, vues en semaine 15) :

```
POST /livres
{"titre": "Ubik"}
```

Une lecture (`GET`) ne doit **rien modifier**.

<div class="jeu-quiz" data-id="apiq1" data-bonne="1" data-oui="Oui." data-non="GET ne doit rien changer.">
<p><strong>À toi :</strong> quelle méthode pour créer un livre ?</p>
<button type="button" data-choix="0">GET</button>
<button type="button" data-choix="1">POST</button>
<button type="button" data-choix="2">DELETE</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### La réponse : ce que le serveur renvoie

À chaque requête, le serveur renvoie **une** réponse, faite de deux parties :

1. un **statut** : un nombre qui dit si cela s'est bien passé (`200` oui, `404` introuvable) ;
2. un **contenu**, souvent en JSON.

```
200
{"id": 2, "titre": "Emma"}
```

En JavaScript, on fabrique cette réponse avec `Response.json(contenu, { status: nombre })`. Sans `status`, le statut vaut 200.

Ton serveur est une fonction : elle **reçoit** une requête et **renvoie** une réponse.

<div class="jeu-quiz" data-id="apiq8" data-bonne="2" data-oui="Oui : un statut, et le plus souvent un contenu." data-non="Que contient la réponse ?">
<p><strong>À toi :</strong> que renvoie toujours le serveur ?</p>
<button type="button" data-choix="0">une page web complète</button>
<button type="button" data-choix="1">le mot de passe du client</button>
<button type="button" data-choix="2">une réponse avec un statut</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Un exemple complet, commenté

Voici l'API d'un cinéma. Elle sait faire deux choses : donner la liste des films, ou un seul film.

```js
// Les données gardées par le serveur
const films = [
  { id: 1, titre: "Alien" },
  { id: 2, titre: "Heidi" },
];

// Une requête entre, une réponse sort
async function gerer(requete) {
  // « /films/2 » : la partie de l'adresse après le nom du serveur
  const chemin = new URL(requete.url).pathname;

  // Cas 1 : toute la liste
  if (requete.method === "GET" && chemin === "/films") {
    return Response.json(films);
  }

  // Cas 2 : un seul film (find renvoie undefined s'il n'y en a pas)
  const film = films.find((f) => chemin === "/films/" + f.id);
  if (requete.method === "GET" && film) {
    return Response.json(film);
  }

  // Tout le reste : on le dit clairement
  return Response.json({ erreur: "introuvable" }, { status: 404 });
}
```

Suis le trajet d'une demande :

<figure class="graphe diagramme">
<svg viewBox="0 0 360 77" role="img" aria-label="Le trajet d&#x27;une requête. La fonction gerer reçoit la demande et choisit la réponse.">
<rect class="ombre" x="4" y="17" width="102.667" height="52" rx="9"/><rect class="b neutre" x="4" y="14" width="102.667" height="52" rx="9"/><text class="t sur-neutre" x="55.3333" y="38" style="font-size:14.0px">GET /films/2</text><text class="petit sur-neutre" x="55.3333" y="58">requête</text><circle class="numero" cx="16" cy="14" r="10"/><text class="petit sur-numero" x="16" y="18" style="font-size:12px">1</text><path class="f " d="M108.667 40L119.7 40.0"/><path class="pointe " d="M126.667 40L119.7 44.5L119.7 35.5Z"/><rect class="ombre" x="128.667" y="17" width="102.667" height="52" rx="9"/><rect class="b action" x="128.667" y="14" width="102.667" height="52" rx="9"/><text class="t sur-action" x="180" y="38">gerer</text><text class="petit sur-action" x="180" y="58">ton code</text><circle class="numero" cx="140.667" cy="14" r="10"/><text class="petit sur-numero" x="140.667" y="18" style="font-size:12px">2</text><path class="f " d="M233.333 40L244.3 40.0"/><path class="pointe " d="M251.333 40L244.3 44.5L244.3 35.5Z"/><rect class="ombre" x="253.333" y="17" width="102.667" height="52" rx="9"/><rect class="b sortie" x="253.333" y="14" width="102.667" height="52" rx="9"/><text class="t sur-sortie" x="304.667" y="38">200 Heidi</text><text class="petit sur-sortie" x="304.667" y="58">réponse</text><circle class="numero" cx="265.333" cy="14" r="10"/><text class="petit sur-numero" x="265.333" y="18" style="font-size:12px">3</text>
</svg>
<figcaption><strong>Figure 2. Le trajet d&#x27;une requête</strong> <span>La fonction gerer reçoit la demande et choisit la réponse.</span></figcaption>
</figure>

| Le client envoie | La ligne qui répond | Il reçoit |
|---|---|---|
| `GET /films` | cas 1 | `200` et les deux films |
| `GET /films/2` | cas 2 | `200` et Heidi |
| `GET /films/9` | la dernière | `404` et `introuvable` |

`async` est là car certaines lignes devront attendre, comme `await requete.json()` pour lire le contenu envoyé (semaine 15).

<div class="jeu-quiz" data-id="apiq9" data-bonne="1" data-oui="Oui : aucun cas ne correspond, on arrive à la dernière ligne." data-non="Aucune condition n'est vraie : descends jusqu'en bas.">
<p><strong>À toi :</strong> avec ce code, que reçoit-on pour <code>DELETE /films/1</code> ?</p>
<button type="button" data-choix="0">200 et le film supprimé</button>
<button type="button" data-choix="1">404 et introuvable</button>
<button type="button" data-choix="2">rien du tout</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Les statuts

Le code de statut permet au client de réagir sans lire de texte : réessayer, demander une connexion, afficher « introuvable ».

| Code | Sens | Quand |
|---|---|---|
| 200 | réussi | une lecture |
| 201 | créé | après un ajout |
| 204 | réussi, rien à renvoyer | après une suppression |
| 400 | demande invalide | titre manquant |
| 401 | non connecté | « qui êtes-vous ? » |
| 403 | interdit | « je sais qui vous êtes, et c'est non » |
| 404 | introuvable | cet élément n'existe pas |

La différence entre **401** et **403** est essentielle. Au 401, se connecter peut résoudre le problème. Au 403, la personne est déjà reconnue : elle n'a simplement pas le droit.

```js
const reponse = Response.json({ erreur: "titre manquant" }, { status: 400 });
```

<div class="jeu-quiz" data-id="apiq2" data-bonne="0" data-oui="Oui : connue, mais pas autorisée." data-non="On sait qui elle est.">
<p><strong>À toi :</strong> une personne connectée veut supprimer la note d&#x27;une autre :</p>
<button type="button" data-choix="0">403</button>
<button type="button" data-choix="1">201</button>
<button type="button" data-choix="2">404 puis suppression</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Les mots de passe

Un serveur ne doit **pas connaître** les mots de passe de ses utilisateurs. Si sa base est volée, ils seraient réutilisés sur d'autres sites.

À l'inscription :

1. tirer au hasard un **sel**, différent pour chaque compte ;
2. calculer une **empreinte** du mot de passe mêlé à ce sel ;
3. enregistrer le sel et l'empreinte, **rien d'autre**.

À la connexion, on refait le calcul avec le sel enregistré, et on compare les empreintes.

Une empreinte est à sens unique, comme un jus de fruits : on ne reconstitue pas le fruit.

| Précaution | Protège contre |
|---|---|
| sel | les tables de mots de passe déjà calculés |
| calcul lent | les millions d'essais par seconde |

Réponds le **même message** pour un compte inconnu et un mauvais mot de passe, afin de ne pas révéler quels comptes existent.

<div class="jeu-quiz" data-id="apiq3" data-bonne="1" data-oui="Oui." data-non="Pense à deux personnes avec le même mot de passe.">
<p><strong>À toi :</strong> à quoi sert le sel ?</p>
<button type="button" data-choix="0">À retrouver le mot de passe</button>
<button type="button" data-choix="1">À ce que deux mots identiques aient des empreintes différentes</button>
<button type="button" data-choix="2">À raccourcir l&#x27;empreinte</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

<div class="jeu-etape" markdown="1">

### Le jeton

Le serveur ne se souvient pas de toi d'une requête à l'autre. Après la connexion, il remet un **jeton**, un long texte impossible à deviner, comme un bracelet à l'entrée d'un festival.

Le client le présente à chaque demande :

```
Authorization: Bearer 3f9c2a7e-...
```

À chaque requête protégée, le serveur pose **deux questions** :

1. **Qui est-ce ?** (authentification) : ce jeton est-il connu ? Sinon, 401.
2. **A-t-il le droit ?** (autorisation) : cette note est-elle à lui ? Sinon, 403.

Oublier la seconde est une faille très courante : une personne connectée change un numéro dans l'adresse et lit les données d'une autre.

Cacher un bouton ne protège rien : tout se vérifie **sur le serveur**.

En production, on ajoute HTTPS, une expiration du jeton, une limite des essais, et de préférence une bibliothèque d'authentification reconnue.

<div class="jeu-quiz" data-id="apiq4" data-bonne="1" data-oui="Oui." data-non="Le navigateur est entre les mains de la personne.">
<p><strong>À toi :</strong> où faut-il vérifier les droits ?</p>
<button type="button" data-choix="0">Dans le navigateur, en cachant le bouton</button>
<button type="button" data-choix="1">Sur le serveur, à chaque requête</button>
<button type="button" data-choix="2">Une seule fois à l&#x27;inscription</button>
<p class="jeu-retour" role="status"></p>
</div>

</div>

## 3. S'entraîner

Dans chaque exercice, tu **complètes la fonction `gerer`** : ton serveur. Le bas du fichier joue le **client** : il lit une liste de requêtes, les donne une par une à `gerer`, puis affiche le statut et le contenu reçus. Ne le modifie pas. Aucun réseau n'est utilisé : tout se passe dans la page.

La ligne `JETON x` d'une saisie fait changer le client de personne connectée.

### Exercice 1 : Lire

Renvoie la liste, un livre, ou 404.

Avec les requêtes

```
GET /livres
GET /livres/2
GET /livres/9
```

le programme affiche

```
200 [{"id":1,"titre":"Dune"},{"id":2,"titre":"Emma"}]
200 {"id":2,"titre":"Emma"}
404 {"erreur":"introuvable"}
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```javascript
const livres = [{ id: 1, titre: "Dune" }, { id: 2, titre: "Emma" }];

async function gerer(requete) {
  const chemin = new URL(requete.url).pathname;
  if (requete.method === "GET" && chemin === "/livres") return Response.json(livres);
  const trouve = livres.find((l) => chemin === "/livres/" + l.id);
  if (requete.method === "GET" && trouve) return Response.json(trouve);
  return Response.json({ erreur: "introuvable" }, { status: 404 });
}

// Ne pas modifier : envoie les requêtes de la saisie à gerer()
const saisie = require("fs").readFileSync(0, "utf8").trim().split(/\r?\n/);
async function main() {
  let jeton = "";
  for (const ligne of saisie) {
    const [, methode, chemin, corps] = ligne.match(/^(\S+) (\S+) ?(.*)$/);
    const options = { method: methode, headers: { Authorization: "Bearer " + jeton } };
    if (corps) options.body = corps;
    const reponse = await gerer(new Request("http://site" + chemin, options));
    const texte = await reponse.text();
    if (texte.includes('"jeton"')) jeton = JSON.parse(texte).jeton;
    console.log(reponse.status + (texte ? " " + texte : ""));
  }
}
return main();
```

</details>

### Exercice 2 : Créer

Valide avant d'enregistrer.

Avec les requêtes

```
POST /livres {"titre":"Ubik"}
POST /livres {"titre":""}
POST /livres {}
```

le programme affiche

```
201 {"id":1,"titre":"Ubik"}
400 {"erreur":"titre manquant"}
400 {"erreur":"titre manquant"}
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```javascript
const livres = [];

async function gerer(requete) {
  const donnees = await requete.json();
  if (typeof donnees.titre !== "string" || donnees.titre === "") {
    return Response.json({ erreur: "titre manquant" }, { status: 400 });
  }
  const livre = { id: livres.length + 1, titre: donnees.titre };
  livres.push(livre);
  return Response.json(livre, { status: 201 });
}

// Ne pas modifier : envoie les requêtes de la saisie à gerer()
const saisie = require("fs").readFileSync(0, "utf8").trim().split(/\r?\n/);
async function main() {
  let jeton = "";
  for (const ligne of saisie) {
    const [, methode, chemin, corps] = ligne.match(/^(\S+) (\S+) ?(.*)$/);
    const options = { method: methode, headers: { Authorization: "Bearer " + jeton } };
    if (corps) options.body = corps;
    const reponse = await gerer(new Request("http://site" + chemin, options));
    const texte = await reponse.text();
    if (texte.includes('"jeton"')) jeton = JSON.parse(texte).jeton;
    console.log(reponse.status + (texte ? " " + texte : ""));
  }
}
return main();
```

</details>

### Exercice 3 : Supprimer

204 après suppression, 404 si le livre n'existe pas.

Avec les requêtes

```
DELETE /livres/1
DELETE /livres/1
GET /livres
```

le programme affiche

```
204
404
200 [{"id":2,"titre":"Emma"}]
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```javascript
const livres = [{ id: 1, titre: "Dune" }, { id: 2, titre: "Emma" }];

async function gerer(requete) {
  const chemin = new URL(requete.url).pathname;
  if (requete.method === "DELETE") {
    const rang = livres.findIndex((l) => chemin === "/livres/" + l.id);
    if (rang === -1) return new Response(null, { status: 404 });
    livres.splice(rang, 1);
    return new Response(null, { status: 204 });
  }
  return Response.json(livres);
}

// Ne pas modifier : envoie les requêtes de la saisie à gerer()
const saisie = require("fs").readFileSync(0, "utf8").trim().split(/\r?\n/);
async function main() {
  let jeton = "";
  for (const ligne of saisie) {
    const [, methode, chemin, corps] = ligne.match(/^(\S+) (\S+) ?(.*)$/);
    const options = { method: methode, headers: { Authorization: "Bearer " + jeton } };
    if (corps) options.body = corps;
    const reponse = await gerer(new Request("http://site" + chemin, options));
    const texte = await reponse.text();
    if (texte.includes('"jeton"')) jeton = JSON.parse(texte).jeton;
    console.log(reponse.status + (texte ? " " + texte : ""));
  }
}
return main();
```

</details>

### Exercice 4 : Inscription et connexion

Ne garde plus le mot de passe, et refuse (401, `identifiants refusés`) un mauvais mot de passe ou un compte inconnu.

Avec les requêtes

```
POST /inscription {"nom":"ada","mdp":"secret123"}
POST /connexion {"nom":"ada","mdp":"secret123"}
POST /connexion {"nom":"ada","mdp":"devine"}
POST /connexion {"nom":"zed","mdp":"x"}
```

le programme affiche

```
201
200 connecté
401 {"erreur":"identifiants refusés"}
401 {"erreur":"identifiants refusés"}
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```javascript
// Fourni : empreinte lente et salée d'un mot de passe (Web Crypto)
async function empreinte(motDePasse, sel) {
  const texte = new TextEncoder();
  const cle = await crypto.subtle.importKey("raw", texte.encode(motDePasse), "PBKDF2", false, [
    "deriveBits",
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: texte.encode(sel), iterations: 10000 },
    cle,
    256,
  );
  return Array.from(new Uint8Array(bits), (o) => o.toString(16).padStart(2, "0")).join("");
}

const comptes = new Map();
const sessions = new Map(); // jeton -> nom

async function gerer(requete) {
  const chemin = new URL(requete.url).pathname;
  const { nom, mdp } = await requete.json();
  if (chemin === "/inscription") {
    const sel = crypto.randomUUID();
    comptes.set(nom, { sel, hache: await empreinte(mdp, sel) });
    return new Response(null, { status: 201 });
  }
  const compte = comptes.get(nom);
  if (!compte || (await empreinte(mdp, compte.sel)) !== compte.hache) {
    return Response.json({ erreur: "identifiants refusés" }, { status: 401 });
  }
  const jeton = crypto.randomUUID();
  sessions.set(jeton, nom);
  return Response.json({ jeton });
}

// Ne pas modifier : contrôle que rien n'est gardé en clair
const enClair = () => JSON.stringify([...comptes]).includes("secret123");

// Ne pas modifier : envoie les requêtes de la saisie à gerer()
const saisie = require("fs").readFileSync(0, "utf8").trim().split(/\r?\n/);
async function main() {
  let jeton = "";
  for (const ligne of saisie) {
    const [, methode, chemin, corps] = ligne.match(/^(\S+) (\S+) ?(.*)$/);
    const options = { method: methode, headers: { Authorization: "Bearer " + jeton } };
    if (corps) options.body = corps;
    const reponse = await gerer(new Request("http://site" + chemin, options));
    const texte = await reponse.text();
    if (texte.includes('"jeton"')) jeton = JSON.parse(texte).jeton;
    console.log(
      reponse.status + (texte.includes('"jeton"') ? " connecté" : texte ? " " + texte : ""),
    );
  }
  if (typeof enClair === "function" && enClair()) console.log("mot de passe en clair !");
}
return main();
```

</details>

### Exercice 5 : La route protégée

Sans jeton connu : 401. Avec : ses notes seulement.

Avec les requêtes

```
GET /notes
JETON j-ada
GET /notes
JETON faux
GET /notes
```

le programme affiche

```
401
200 ["Rendre Dune"]
401
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```javascript
const sessions = new Map([["j-ada", "ada"], ["j-bo", "bo"]]);
const notes = [
  { id: 1, auteur: "ada", texte: "Rendre Dune" },
  { id: 2, auteur: "bo", texte: "Lire Emma" },
];

async function gerer(requete) {
  const jeton = (requete.headers.get("Authorization") ?? "").replace("Bearer ", "");
  const nom = sessions.get(jeton);
  if (!nom) return new Response(null, { status: 401 });
  return Response.json(notes.filter((n) => n.auteur === nom).map((n) => n.texte));
}

// Ne pas modifier : envoie les requêtes de la saisie à gerer()
const saisie = require("fs").readFileSync(0, "utf8").trim().split(/\r?\n/);
async function main() {
  let jeton = "";
  for (const ligne of saisie) {
    if (ligne.startsWith("JETON ")) { jeton = ligne.slice(6); continue; }
    const [, methode, chemin, corps] = ligne.match(/^(\S+) (\S+) ?(.*)$/);
    const options = { method: methode, headers: { Authorization: "Bearer " + jeton } };
    if (corps) options.body = corps;
    const reponse = await gerer(new Request("http://site" + chemin, options));
    const texte = await reponse.text();
    if (texte.includes('"jeton"')) jeton = JSON.parse(texte).jeton;
    console.log(reponse.status + (texte ? " " + texte : ""));
  }
}
return main();
```

</details>

### Exercice 6 : Les droits

Seul l'auteur supprime sa note.

Avec les requêtes

```
JETON j-bo
DELETE /notes/1
DELETE /notes/9
DELETE /notes/2
```

le programme affiche

```
403
404
204
```

<details markdown="1">
<summary>Corrigé (après avoir essayé)</summary>

```javascript
const sessions = new Map([["j-ada", "ada"], ["j-bo", "bo"]]);
const notes = [
  { id: 1, auteur: "ada", texte: "Rendre Dune" },
  { id: 2, auteur: "bo", texte: "Lire Emma" },
];

async function gerer(requete) {
  const jeton = (requete.headers.get("Authorization") ?? "").replace("Bearer ", "");
  const nom = sessions.get(jeton);
  if (!nom) return new Response(null, { status: 401 });
  // DELETE /notes/1 : seul l'auteur peut supprimer (403 sinon), 404 si absente
  const chemin = new URL(requete.url).pathname;
  const rang = notes.findIndex((n) => chemin === "/notes/" + n.id);
  if (rang === -1) return new Response(null, { status: 404 });
  if (notes[rang].auteur !== nom) return new Response(null, { status: 403 });
  notes.splice(rang, 1);
  return new Response(null, { status: 204 });
}

// Ne pas modifier : envoie les requêtes de la saisie à gerer()
const saisie = require("fs").readFileSync(0, "utf8").trim().split(/\r?\n/);
async function main() {
  let jeton = "";
  for (const ligne of saisie) {
    if (ligne.startsWith("JETON ")) { jeton = ligne.slice(6); continue; }
    const [, methode, chemin, corps] = ligne.match(/^(\S+) (\S+) ?(.*)$/);
    const options = { method: methode, headers: { Authorization: "Bearer " + jeton } };
    if (corps) options.body = corps;
    const reponse = await gerer(new Request("http://site" + chemin, options));
    const texte = await reponse.text();
    if (texte.includes('"jeton"')) jeton = JSON.parse(texte).jeton;
    console.log(reponse.status + (texte ? " " + texte : ""));
  }
}
return main();
```

</details>

## 4. Créer

Fais tourner une vraie API sur ton ordinateur avec [Express](https://expressjs.com/fr/) et une base SQLite : inscription, connexion, notes privées. Appelle-la depuis ta page web.

## 5. Se noter sur 20

| Critère | Points |
|---|---|
| Exercices réussis | 12 |
| Projet qui fonctionne | 8 |

On valide à partir de 14.
