require('dotenv').config(); // Charge les variables d'environnement depuis le fichier .env
const express = require('express');
const morgan = require('morgan');
const { routeIntrouvable, gestionErreurs } = require('./middlewares/erreurs');
const routerPokemons = require('./routes/pokemons');
const routerDresseurs = require('./routes/dresseurs');
const sequelize = require('./config/sequelize');

/*
CRUD = Create, Read, Update, Delete
*/


// Appel de la fonction express() pour creer une instance de l'application
// La variable app represente notre serveur web
const app = express();

// Indique sur quel port le serveur doit ecouter les requetes
const port = 3000;


// Affiche chaque requete recu dans le terminal
app.use(morgan('dev'));
app.use(express.json()); // Middleware pour parser le corps des requêtes en JSON
app.use("/api/pokemons", routerPokemons); // Utilisation des routes définies dans le fichier routes/pokemons.js

// Affiche le nombre de requettes recues par le serveur
app.use((req, res, next) => {
  if (!app.locals.requeteCount) {
    app.locals.requeteCount = 0;
  }
  app.locals.requeteCount++;

  next();
});

app.use('/api/dresseurs', routerDresseurs);

// Definit la route GET '/'
app.get('/', (req, res) => {
  // renvoie une chaine de caracteres au navigateur
  res.send('Hello, Express, wink wink !');
});

// Renvoie le nombre de requetes recues par le serveur
app.get('/api/statistiques', (req, res) => {
  res.json({ nombreDeRequetes: app.locals.requeteCount });
});

// Route de test: provoque volonterment une erreur pour tester le middleware de gestion des erreurs
app.get('/api/test-erreur', (req, res) => {
  throw new Error('Erreur volontaire pour tester le middleware de gestion des erreurs');
});


sequelize.authenticate()
  .then(() => {
    console.log('Connexion à la base de données réussie.');
  })
  .catch((error) => {
    console.error("Impossible de se connecter à la base de données", error.message);
  });


// Demarre le serveur 
app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});