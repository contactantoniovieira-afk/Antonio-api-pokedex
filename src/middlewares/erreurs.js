
// le middleware 404
const routeIntrouvable = (req, res) => {
  res.status(404).json({ message: 'Route introuvable' });
}

// le middleware de gestion des erreurs
const gestionErreurs = (err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Erreur interne du serveur' });
};

module.exports = { routeIntrouvable, gestionErreurs };