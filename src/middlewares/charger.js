const db = require('../config/database');

// cherche un pokemon correspondant à req.id
const chargerPokemon = async (req, res, next) => {
  const [pokemons] = await db.execute('SELECT * FROM pokemons WHERE id = ?', [req.id]);
  const pokemon = pokemons[0];

  if (!pokemon) {
    return res.status(404).json({ error: 'Pokemon non trouvé' });
  }

  req.pokemon = pokemon;
  next();
}

// cherche un dresseur correspondant à req.id
const chargerDresseur = async (req, res, next) => {
  const [dresseurs] = await db.execute('SELECT * FROM dresseurs WHERE id = ?', [req.id]);
  const dresseur = dresseurs[0];

  if (!dresseur) {
    return res.status(404).json({ error: 'Dresseur non trouvé' });
  }

  req.dresseur = dresseur;
  next();
}


module.exports = { chargerPokemon, chargerDresseur };