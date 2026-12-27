// Explications en langage simple, affichées en tête des semaines et des missions.
// Semaine : [à quoi ça sert, image de la vie courante, comment t'y prendre]
window.SEMAINES = [
["Un programme est une liste d'ordres. Commence par en donner un : afficher un texte.","Comme une recette : la machine lit les lignes de haut en bas, une par une.","Devine ce qui va s'afficher, lance, compare."],
["Un programme doit retenir des informations pour s'en servir plus tard.","Une variable est une boîte avec une étiquette. Le type dit ce qu'il y a dedans : un nombre ou du texte.","Suis le contenu de chaque boîte sur un papier, ligne après ligne."],
["Un programme doit choisir quoi faire selon la situation.","Comme à un carrefour : s'il pleut, je prends le parapluie, sinon les lunettes.","Teste chaque chemin, et surtout la valeur pile à la limite."],
["Répéter sans recopier cent fois la même ligne.","Comme faire des tours de piste : il faut savoir quand s'arrêter.","Écris d'abord les trois premiers tours à la main."],
["Donner un nom à une suite d'ordres pour la réutiliser.","Comme « faire la vaisselle » : un seul mot, plusieurs gestes derrière.","Décide ce qui entre dans la fonction et ce qui en sort."],
["Ranger beaucoup de valeurs dans un seul endroit.","Une liste de courses numérotée. Attention : on compte à partir de 0.","Essaie avec une liste vide, puis avec un seul élément."],
["Retrouver une information grâce à son nom plutôt qu'à sa position.","Un répertoire : tu cherches « Ada » et tu lis son numéro.","Demande-toi ce qui sert de clé, et que faire si elle manque."],
["Garder les données après la fermeture, et ne pas planter à la première erreur.","Un cahier que l'on range : il est encore là demain.","Imagine le pire : fichier absent, saisie absurde."],
["Vérifier que le programme marche, trouver où il se trompe et revenir en arrière.","Un brouillon dont tu gardes chaque version.","Réduis le problème au plus petit exemple qui échoue."],
["Assembler tout ce que tu sais dans un vrai programme.","Après les gammes, le premier morceau entier.","Fais marcher une commande à la fois."],
["Découvrir que tes idées restent valables dans un autre langage.","Changer de langue : « bonjour » devient « hello », le salut reste le même.","Pose les deux versions côte à côte."],
["Manipuler des groupes de fiches, comme dans les vraies applications.","Un classeur : chaque fiche a les mêmes rubriques.","Dessine une fiche avant de coder."],
["Construire ce que l'on voit à l'écran dans un navigateur.","HTML est la charpente de la maison, CSS la peinture.","Ouvre la page après chaque petit changement."],
["Faire réagir la page quand on clique ou qu'on écrit.","Une sonnette : rien ne se passe tant qu'on n'appuie pas.","Demande-toi : quel geste, puis quel effet ?"],
["Aller chercher des informations ailleurs et attendre la réponse.","Commander au restaurant : le plat arrive plus tard, parfois pas du tout.","Prévois l'attente et l'échec."],
["Prouver que tout marche et montrer ton travail aux autres.","La répétition générale avant la première.","Écris le résultat attendu avant de lancer."],
["Annoncer la nature de chaque donnée pour que les erreurs se voient avant de lancer.","Des prises de formes différentes : impossible de brancher n'importe quoi.","Lis le premier message d'erreur, et seulement lui."],
["Regrouper des données et les actions qui vont avec.","Un distributeur : on appuie sur des boutons, on ne met pas la main dedans.","Décide ce que l'objet autorise et ce qu'il refuse."],
["Permettre à des objets différents de répondre à la même demande.","Toute télécommande a un bouton marche, chaque appareil réagit à sa façon.","Écris d'abord le contrat, puis ceux qui le respectent."],
["Choisir le bon rangement et gérer ce qui tourne mal.","Une file d'attente, un sac ou un annuaire : chacun son usage.","Demande-toi comment tu vas chercher l'information."],
["Laisser la machine revérifier tout à ta place après chaque changement.","Un détecteur de fumée : il veille sans que tu y penses.","Un cas normal, une limite, une erreur."],
["Comprendre un code déjà écrit et le rendre plus clair sans changer ce qu'il fait.","Ranger une pièce sans rien jeter.","Un petit changement, puis les tests."],
["Interroger de grandes quantités de données rangées en tableaux.","Demander au bibliothécaire : « quels livres sont sortis ? » Tu dis quoi, pas comment.","Construis la requête morceau par morceau."],
["Réunir objets, listes et règles dans une vraie application.","La maison après les briques.","Sépare la saisie, les règles et l'affichage."],
["Résumer et croiser des données pour répondre à des questions.","Compter les voix par bureau après un vote.","Vérifie le total sur un tout petit tableau."],
["Transformer des données sans modifier les originales.","Une chaîne d'atelier : chaque poste transforme et passe au suivant.","Une transformation à la fois."],
["Voir ce que les autres langages font à ta place : la mémoire.","Un pointeur est une adresse sur un papier, pas la maison elle-même.","Dessine les cases et les flèches."],
["Comparer deux solutions justes : laquelle reste rapide quand les données grossissent ?","Chercher un mot page par page, ou ouvrir le dictionnaire au milieu.","Compte les essais avec 10 puis 1 000 éléments."],
["Faire dialoguer deux programmes à distance.","Une lettre et sa réponse, avec un code qui dit si tout va bien.","Note qui demande quoi, et ce qui est répondu."],
["Empêcher qu'on abuse de ton programme.","Fermer la porte à clé et vérifier qui sonne.","Traite toute saisie comme suspecte."],
["Apprendre à apprendre : le vrai but du parcours.","Arriver dans un pays inconnu avec un guide et des repères.","Cherche dans la documentation les idées que tu connais déjà."],
["S'échauffer dans ton nouveau langage.","Les six mêmes recettes dans une nouvelle cuisine.","Fais marcher avant de faire joli."],
["Décider quoi construire avant de construire.","Le plan avant la maison.","Écris qui s'en sert et ce qu'il doit obtenir."],
["Obtenir vite un programme qui tourne, même petit.","Un vélo à une vitesse vaut mieux que des pièces de voiture.","Enregistre une version à chaque étape réussie."],
["Rendre ton projet solide face aux imprévus.","Essayer le parapluie sous la pluie.","Attaque ton programme comme le génie."],
["Faire vérifier et relire ton travail.","Un deuxième regard voit la faute que tu ne vois plus.","Demande des questions, pas des compliments."],
["Permettre à quelqu'un d'autre d'utiliser ton travail.","La notice dans la boîte.","Suis ta notice sur un autre ordinateur."],
["Montrer que tu sais te débrouiller dans l'inconnu.","Le permis de conduire sur une route jamais prise.","Comprends, change un détail, vérifie, recommence."]];
// Mission : [à quoi ça sert, comment jouer, ce que tu viens d'apprendre]
window.PRO = {
  ts: ["Dans un gros programme, une faute de type passe inaperçue jusqu'à la panne.","Comme une prise détrompeur : la mauvaise fiche n'entre pas.","Lis le message d'erreur, il dit ce qui était attendu."],
  react: ["Mettre à jour un écran à la main devient vite ingérable.","Comme un tableau d'affichage : tu changes les données, l'affichage suit.","Regarde l'aperçu sous ton code et clique dedans."],
  pro1: ["En entreprise, on code à plusieurs sur les mêmes fichiers.","Comme un document partagé, mais chacun prépare ses changements à part avant de les proposer.","Lis les étapes, puis résous de vrais conflits."],
  pro2: ["On reçoit souvent du code écrit par d'autres, humains ou machines.","Relire, c'est chercher le cas qui fait échouer.","Essaie les limites : vide, zéro, valeur du seuil."],
  pro3: ["La plupart du travail consiste à modifier un programme qui existe déjà.","Comme un réparateur : comprendre avant de démonter.","Reproduis, change peu, vérifie."]
};
window.OBJETS = ["Les grandes applications manipulent des milliers de choses : des clients, des livres, des véhicules. Les objets permettent de ne pas s'y perdre.","Une télécommande : un seul bouton, et chaque appareil réagit à sa façon.","Joue la mission, lis les étapes, puis écris les mêmes objets dans trois langages."];
window.MISSIONS = {
"genie-objets":["Que se passe-t-il quand un nouvel appareil arrive ? Découvre comment ne pas tout réécrire.","Apprends à chaque appareil à s'éteindre, puis donne ses ordres à la télécommande.","Donner le même ordre à des objets différents : le polymorphisme."],
"genie-biblio":["Une machine ne devine rien. Découvre tout ce que tu fais sans y penser.","Ajoute des étapes dans chaque bloc, puis lance le génie. S'il trouve une faille, corrige.","Un programme réagit à des événements, et l'ordre des étapes compte."],
"genie-portier":["Un programme doit décider et compter.","Dis au portier qui laisse entrer, et dans quel cas.","Condition, compteur et répétition : tu les retrouveras dans tous les langages."],
"genie-annuaire":["Il y a une façon lente et une façon maligne de chercher.","Compte les questions que pose ton génie.","Couper en deux à chaque essai : c'est la recherche par dichotomie."],
"genie-change":["Dans la vraie vie, la demande change après coup.","Adapte ta consigne sans la réécrire entièrement.","Ranger un geste dans une fonction permet de ne le modifier qu'à un seul endroit."],
"genie-comptoir":["Plusieurs choses arrivent dans un ordre que tu ne choisis pas.","Prévois chaque événement, même au mauvais moment.","Un programme garde en mémoire son état pour répondre juste."],
"genie-monnaie":["Trouver la meilleure façon, pas seulement une façon qui marche.","Range tes étapes dans le bon ordre.","Prendre d'abord le plus gros : un algorithme glouton."],
"genie-tri":["Classer, avec une machine qui ne voit que deux objets à la fois.","Fais avancer la main, échange, recommence.","De petits gestes répétés rangent n'importe quelle étagère : un tri."]};
