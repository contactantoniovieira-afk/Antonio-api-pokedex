const express = require('express');
const dresseurs = require('../data/dresseurs');
const verifierId = require('../middlewares/verifierId');
const { chargerDresseur } = require('../middlewares/charger');
const router = express.Router();
const db = require('../config/database');

// renvoie la liste de tous les dresseurs au format JSON.
router.get('/', async (req, res) => {
  const ville = req.query.ville;

  if (ville) {
    const [resultat] = await db.execute('SELECT * FROM dresseurs WHERE ville = ?', [ville]);
    return res.json(resultat);
  }

  const [dresseurs] = await db.execute('SELECT * FROM dresseurs');
  res.json(dresseurs);
});

// modifie un dresseur en fonction de son id
router.put('/:id', verifierId, (req, res) => {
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
router.delete('/:id', verifierId, (req, res) => {
  const index = dresseurs.findIndex(d => d.id === req.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Dresseur non trouvé' });
  }

  dresseurs.splice(index, 1);
  res.status(204).send();
});

// Ajoute un nouveau dresseur à la liste des dresseurs.
router.post('/', (req, res) => {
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
router.get('/nombre', async (req, res) => {
  const [resultat] = await db.execute('SELECT COUNT(*) AS total FROM dresseurs');
  res.json(resultat[0]);
});

//renvoie le dresseur correspondant à l'identifiant.
router.get('/:id', verifierId, chargerDresseur, (req, res) => {
  res.json(req.dresseur);
});

module.exports = router;