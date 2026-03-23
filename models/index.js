const sequelize = require('../config/db');
const Tarea = require('./Tarea'); // Importamos el nuevo modelo

module.exports = { 
  sequelize, 
  Tarea 
};