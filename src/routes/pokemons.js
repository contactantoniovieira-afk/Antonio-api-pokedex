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
router.post('/',async (req, res) => {
  const nom = req.body.name;
  const type = req.body.type;

  if (!nom) {
    res.status(400).json({ error: 'Le nom du pokemon est requis' });
  }

  if (!type) {
    res.status(400).json({ error: 'Le type du pokemon est requis' });
  }

  const [resultat] = await db.execute("INSERT INTO pokemons (nom, type) VALUES (?, ?)", [nom, type]);

  const nouveauPokemon = { id: resultat.insertId, nom: nom, type: type };
  pokemons.push(nouveauPokemon);

  res.status(201).json(nouveauPokemon);
});

// Renvoie un pokemon choisi au hasard
router.get('/aleatoire',async (req, res) => {
  const [pokemons] = await db.execute('SELECT * FROM pokemons ORDER BY RAND() LIMIT 1');

  res.json(pokemons[0]);
});

// Renvoie un pokemon en fonction de son id
router.get('/:id', verifierId, chargerPokemon, (req, res) => {
  res.json(req.pokemon);
});

// modifier un pokemon 
router.put('/:id', verifierId, chargerPokemon, async (req, res) => {

  const nom = req.body.nom;
  const type = req.body.type;

  if (!nom || !type) {
    return res.status(400).json({ error: 'Le nom et le type du pokemon sont requis' });
  }

  await db.execute('UPDATE pokemons SET nom = ?, type = ? WHERE id = ?', [nom, type, req.id]);

  res.json({ id: req.id, nom: nom, type: type });
})  

// supprime un pokemon en fonction de son id
router.delete('/:id', verifierId, async (req, res) => {
  const [resultat] = await db.execute('DELETE FROM pokemons WHERE id = ?', [req.id]);

  if (resultat.affectedRows === 0) {
    return res.status(404).json({ error: 'Pokemon non trouvé' });
  }
  

  res.status(204).json();
});


module.exports = router;