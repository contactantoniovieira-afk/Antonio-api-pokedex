const express = require('express');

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

// Definit la route GET '/'
app.get('/', (req, res) => {
  // renvoie une chaine de caracteres au navigateur
  res.send('Hello, Express, wink wink !');
});

// Renvoie la liste des pokemons
app.get('/api/pokemons', (req, res) => {
  res.json(pokemons);
});

// Renvoie un pokemon en fonction de son id
app.get('/api/pokemons/:id', (req, res) => {
  const id = Number(req.params.id);
  const pokemon = pokemons.find(p => p.id === id);
  res.json(pokemon);
});

// renvoie la liste de tous les dresseurs au format JSON.
app.get('/api/dresseurs', (req, res) => {
  res.json(dresseurs);
});

//renvoie le dresseur correspondant à l'identifiant.
app.get('/api/dresseurs/:id', (req, res) => {
  const id = Number(req.params.id);
  const dresseur = dresseurs.find(d => d.id === id);
  res.json(dresseur);
});

// Demarre le serveur 
app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});