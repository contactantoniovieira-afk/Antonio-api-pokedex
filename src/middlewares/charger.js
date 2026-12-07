const pokemons = require('../data/pokemons');
const dresseurs = require('../data/dresseurs');

// cherche un pokemon correspondant à req.id
const chargerPokemon = (req, res, next) => {
  const pokemon = pokemons.find(p => p.id === req.id);

    if (!pokemon) {
        return res.status(404).json({ error: 'Pokemon non trouvé' });
    }

    req.pokemon = pokemon;
    next();
}

// cherche un dresseur correspondant à req.id
const chargerDresseur = (req, res, next) => {
  const dresseur = dresseurs.find(d => d.id === req.id);

    if (!dresseur) {
        return res.status(404).json({ error: 'Dresseur non trouvé' });
    }

    req.dresseur = dresseur;
    next();
}


module.exports = { chargerPokemon, chargerDresseur };