const express = require('express');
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
router.put('/:id', verifierId, chargerDresseur, async (req, res) => {
  const nom = req.body.nom;
  const ville = req.body.ville;

  if (!nom || !ville) {
    return res.status(400).json({ error: 'Le nom et la ville du dresseur sont requis' });
  }

  await db.execute('UPDATE dresseurs SET nom = ?, ville = ? WHERE id = ?', [nom, ville, req.id]);

  res.json({ id: req.id, nom, ville });
});

// supprime un dresseur en fonction de son id
router.delete('/:id', verifierId, async (req, res) => {
  const [resultat] = await db.execute('DELETE FROM dresseurs WHERE id = ?', [req.id]);

  if (resultat.affectedRows === 0) {
    return res.status(404).json({ error: 'Dresseur non trouvé' });
  }

  res.status(204).send();
});

// Ajoute un nouveau dresseur à la liste des dresseurs.
router.post('/', async (req, res) => {
  const nom = req.body.name;
  const ville = req.body.ville;

  if (!nom) {
    return res.status(400).json({ error: 'Le nom du dresseur est requis' });
  }

  if (!ville) {
    return res.status(400).json({ error: 'La ville du dresseur est requise' });
  }

  const [resultat] = await db.execute('INSERT INTO dresseurs (nom, ville) VALUES (?, ?)', [nom, ville]);
  const nouveauDresseur = { id: resultat.insertId, nom, ville };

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