const express = require("express");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");
const { randomUUID, randomBytes, scryptSync } = require("node:crypto"); // pour l'étape 3

function creerApp(cheminBase) {
  const base = new DatabaseSync(cheminBase);
  base.exec("CREATE TABLE IF NOT EXISTS livres (id INTEGER PRIMARY KEY, titre TEXT NOT NULL)");
  // Étapes 3 et 4 : crée ici les tables des comptes, des sessions et des prêts

  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "public")));

  app.get("/api/livres", (requete, reponse) => {
    reponse.json([]); // Étape 1 : lire les livres dans la base
  });

  // Étapes 2, 3 et 4 : ajoute ici les autres routes

  return app;
}

module.exports = creerApp;

if (require.main === module) {
  const port = process.env.PORT || 3000;
  creerApp(process.env.BASE || "bibliotheque.db").listen(port, () =>
    console.log("http://localhost:" + port),
  );
}
