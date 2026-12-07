const express = require('express');
const { randomInt } = require('crypto');
const morgan = require('morgan');

/*
CRUD = Create, Read, Update, Delete
*/


// Appel de la fonction express() pour creer une instance de l'application
// La variable app represente notre serveur web
const app = express();

// Indique sur quel port le serveur doit ecouter les requetes
const port = 3000;

const pokemons = [
  { id: 1, name: 'Bulbasaur', type: 'plante' },
  { id: 4, name: 'Salamèche', type: 'feu' },
  { id: 7, name: 'Carapuce', type: 'eau' },
  { id: 25, name: 'Pikachu', type: 'électrique' },
  { id: 37, name: 'Vulpix', type: 'feu' },
];

const dresseurs = [
  { id: 1, name: 'Sacha', ville: 'bourg-palette' },
  { id: 2, name: 'Ondine', ville: 'azuria' },
  { id: 3, name: 'Pierre', ville: 'argenta' },
  { id: 4, name: 'Régis', ville: 'bourg-palette' }
];



// Affiche chaque requete recu dans le terminal
app.use(morgan('dev'));
app.use(express.json()); // Middleware pour parser le corps des requêtes en JSON

// Affiche le nombre de requettes recues par le serveur
app.use((req, res, next) => {
  if (!app.locals.requeteCount) {
    app.locals.requeteCount = 0;
  }
  app.locals.requeteCount++;

  next();
});

const verifierId = (req, res, next) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "l'id doit être un nombre" });
  }

  req.id = id;
  next();
};

// Definit la route GET '/'
app.get('/', (req, res) => {
  // renvoie une chaine de caracteres au navigateur
  res.send('Hello, Express, wink wink !');
});

// Renvoie la liste des pokemons
app.get('/api/pokemons', (req, res) => {
  const type = req.query.type;

  if (type) {
    const resultat = pokemons.filter(p => p.type === type);
    return res.json(resultat);
  }

  res.json(pokemons);
});

// Renvoie un pokemon choisi au hasard
app.get('/api/pokemons/aleatoire', (req, res) => {
  const index = randomInt(pokemons.length);

  res.json(pokemons[index]);
});

// Renvoie un pokemon en fonction de son id
app.get('/api/pokemons/:id', verifierId, (req, res) => {
  
  const pokemon = pokemons.find(p => p.id === req.id);

  if (!pokemon) {
    return res.status(404).json({ error: 'Pokemon non trouvé' });
  }
  res.json(pokemon);
});

// modifier un pokemon 
app.put('/api/pokemons/:id', verifierId, (req, res) => {
  const pokemon = pokemons.find(p => p.id === req.id);

  if (!pokemon) {
    return res.status(404).json({ error: 'Pokemon non trouvé' });
  }

  const nom = req.body.nom;
  const type = req.body.type;

  if (!nom || !type) {
    return res.status(400).json({ error: 'Le nom et le type du pokemon sont requis' });
  }

  pokemon.nom = nom;
  pokemon.type = type;

  res.json(pokemon);
})  

// supprime un pokemon en fonction de son id
app.delete('/api/pokemons/:id', verifierId, (req, res) => {
  const index = pokemons.findIndex(p => p.id === req.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Pokemon non trouvé' });
  }

  pokemons.splice(index, 1);

  res.status(204).send();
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

// Ajoute un nouveau pokemon à la liste des pokemons.
app.post('/api/pokemons', (req, res) => {
  const nom = req.body.name;
  const type = req.body.type;

  if (!nom) {
    res.status(400).json({ error: 'Le nom du pokemon est requis' });
  }

  if (!type) {
    res.status(400).json({ error: 'Le type du pokemon est requis' });
  }

  let idMax = 0;
  for (const pokemon of pokemons) {
    if (pokemon.id > idMax) {
      idMax = pokemon.id;
    }
  }
  const nouveauPokemon = { id: idMax + 1, nom: nom, type: type };
  pokemons.push(nouveauPokemon);

  res.status(201).json(nouveauPokemon);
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
app.get('/api/dresseurs/:id', (req, res) => {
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

app.use((req, res) => {
  res.status(404).json({ message: 'Route introuvable' });
});

// gere toutes les erreures survenues dans les routes
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Erreur interne du serveur' });
});

// Demarre le serveur 
app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});