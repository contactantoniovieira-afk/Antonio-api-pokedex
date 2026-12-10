const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

// Décrire la table "pokemons"
const Pokemon = sequelize.define('Pokemon', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
    nom: {
      type: DataTypes.STRING(50),
      allowNull: false
    }
    ,
    type: {
      type: DataTypes.STRING(50),
      allowNull: false
    }
  }, {
    tableName: 'pokemons',
    timestamps: false
  });

module.exports = Pokemon;