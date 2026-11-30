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

// Demarre le serveur 
app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});