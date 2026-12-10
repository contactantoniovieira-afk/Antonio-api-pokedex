const express = require('express');
const { randomInt } = require('crypto');
const pokemons = require('../data/pokemons');
const verifierId = require('../middlewares/verifierId');
const { chargerPokemon} = require('../middlewares/charger');
const router = express.Router();
const db = require('../config/database');

// Renvoie la liste des pokemons
router.get('/',async (req, res) => {
  const type = req.query.type;

  if (type) {
    const [resultat] = await db.execute('SELECT * FROM pokemons WHERE type=?', [type]);
    return res.json(resultat);
  }

  // pkemons = [lignes, colonnes]
  const [pokemons] = await db.execute('SELECT * FROM pokemons');
  res.json(pokemons);
});

// Ajoute un nouveau pokemon à la liste des pokemons.
router.post('/', (req, res) => {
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

// Renvoie un pokemon choisi au hasard
router.get('/aleatoire', (req, res) => {
  const index = randomInt(pokemons.length);

  res.json(pokemons[index]);
});

// Renvoie un pokemon en fonction de son id
router.get('/:id', verifierId, chargerPokemon, (req, res) => {
  
  const pokemon = pokemons.find(p => p.id === req.id);

  if (!pokemon) {
    return res.status(404).json({ error: 'Pokemon non trouvé' });
  }
  res.json(pokemon);
});

// modifier un pokemon 
router.put('/:id', verifierId, (req, res) => {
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
router.delete('/:id', verifierId, (req, res) => {
  const index = pokemons.findIndex(p => p.id === req.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Pokemon non trouvé' });
  }

  pokemons.splice(index, 1);

  res.status(204).send();
});


module.exports = router;