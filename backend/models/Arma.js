// backend/models/Arma.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Arma = sequelize.define('tabla_arma', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'El nombre del arma es obligatorio'
      },
      len: {
        args: new Array(2, 100),
        msg: 'El nombre debe tener entre 2 y 100 caracteres'
      }
    }
  },
  lugar: {
    type: DataTypes.STRING(150),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'El lugar o glifo es obligatorio'
      },
      len: {
        args: new Array(2, 150),
        msg: 'El lugar debe tener entre 2 y 150 caracteres'
      }
    }
  },
  piso: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
    validate: {
      min: {
        args: 1,
        msg: 'El piso mínimo es 1'
      },
      max: {
        args: 5,
        msg: 'El piso máximo es 5'
      }
    }
  },
  sub: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'pre-boss',
    validate: {
      isIn: {
        args: [['pre-boss', 'boss', 'bonus']],
        msg: 'Sub no válido'
      }
    }
  },
  imagen: {
    type: DataTypes.BLOB('long'),
    allowNull: true
  }
}, {
  tableName: 'tabla_arma',
  timestamps: false
});

module.exports = Arma;