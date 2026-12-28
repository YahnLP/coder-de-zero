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
