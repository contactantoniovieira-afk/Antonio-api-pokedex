require('dotenv').config(); // Charge les variables d'environnement depuis le fichier .env
const express = require('express');
const { randomInt } = require('crypto');
const morgan = require('morgan');
const pokemons = require('./data/pokemons');
const dresseurs = require('./data/dresseurs');
const verifierId = require('./middlewares/verifierId');
const { chargerPokemon, chargerDresseur } = require('./middlewares/charger');
const { routeIntrouvable, gestionErreurs } = require('./middlewares/erreurs');
const routerPokemons = require('./routes/pokemons');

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


// Definit la route GET '/'
app.get('/', (req, res) => {
  // renvoie une chaine de caracteres au navigateur
  res.send('Hello, Express, wink wink !');
});



// renvoie la liste de tous les dresseurs au format JSON.
app.get('/api/dresseurs', (req, res) => {
  
  const ville = req.query.ville;

if (ville) {
  const resultat = dresseurs.filter(d => d.ville === ville);
  return res.json(resultat);
}
  res.json(dresseurs);
});

// modifie un dresseur en fonction de son id
app.put('/api/dresseurs/:id', verifierId, (req, res) => {
  const dresseur = dresseurs.find(d => d.id === req.id);

  if (!dresseur) {
    return res.status(404).json({ error: 'Dresseur non trouvé' });
  }

  const nom = req.body.nom;
  const ville = req.body.ville;

  if (!nom || !ville) {
    return res.status(400).json({ error: 'Le nom et la ville du dresseur sont requis' });
  }

  dresseur.nom = nom;
  dresseur.ville = ville;

  res.json(dresseur);
});

// supprime un dresseur en fonction de son id
app.delete('/api/dresseurs/:id', verifierId, (req, res) => {
  const index = dresseurs.findIndex(d => d.id === req.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Dresseur non trouvé' });
  }

  dresseurs.splice(index, 1);
  res.status(204).send();
});



// Ajoute un nouveau dresseur à la liste des dresseurs.
app.post('/api/dresseurs', (req, res) => {
  const nom = req.body.name;
  const ville = req.body.ville;

  if (!nom) {
    res.status(400).json({ error: 'Le nom du dresseur est requis' });
  }

  if (!ville) {
    res.status(400).json({ error: 'La ville du dresseur est requise' });
  }

  let idMax = 0;
  for (const dresseur of dresseurs) {
    if (dresseur.id > idMax) {
      idMax = dresseur.id;
    }
  }
  const nouveauDresseur = { id: idMax + 1, nom: nom, ville: ville };
  dresseurs.push(nouveauDresseur);

  res.status(201).json(nouveauDresseur);
});

//Renvoie le nombre total de dresseurs.
app.get('/api/dresseurs/nombre', (req, res) => {
  const nombre = dresseurs.length;
  res.json({ total: nombre });
});

//renvoie le dresseur correspondant à l'identifiant.
app.get('/api/dresseurs/:id', verifierId, chargerDresseur, (req, res) => {
  const id = Number(req.params.id);
  const dresseur = dresseurs.find(d => d.id === id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Identifiant invalide' });
  }

  if (!dresseur) {
    return res.status(404).json({ error: 'Dresseur non trouvé' });
  }
  res.json(dresseur);
});


// Renvoie le nombre de requetes recues par le serveur
app.get('/api/statistiques', (req, res) => {
  res.json({ nombreDeRequetes: app.locals.requeteCount });
});

// Route de test: provoque volonterment une erreur pour tester le middleware de gestion des erreurs
app.get('/api/test-erreur', (req, res) => {
  throw new Error('Erreur volontaire pour tester le middleware de gestion des erreurs');
});



// Demarre le serveur 
app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});