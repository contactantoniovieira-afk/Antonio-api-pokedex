const Pokemon = require('../models/pokemon');
const Dresseur = require('../models/Dresseur');

// cherche un pokemon correspondant à req.id
const chargerPokemon = async (req, res, next) => {
  // Renvoie un pokemon en fonction de son id
  const pokemon = await Pokemon.findByPk(req.id);

  if (!pokemon) {
    return res.status(404).json({ error: 'Pokemon non trouvé' });
  }

  req.pokemon = pokemon;
  next();
}

// cherche un dresseur correspondant à req.id
const chargerDresseur = async (req, res, next) => {
  const dresseur = await Dresseur.findByPk(req.id);

  if (!dresseur) {
    return res.status(404).json({ error: 'Dresseur non trouvé' });
  }

  req.dresseur = dresseur;
  next();
}


module.exports = { chargerPokemon, chargerDresseur };