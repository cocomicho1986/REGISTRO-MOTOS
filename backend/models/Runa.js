// backend/models/Runa.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Runa = sequelize.define('tabla_runa', {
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
        msg: 'El nombre de la runa es obligatorio'
      },
      len: {
        args: new Array(2, 100),
        msg: 'El nombre debe tener entre 2 y 100 caracteres'
      }
    }
  },
  lugar: {
    type: DataTypes.STRING(150),
    allowNull: true,
    validate: {
      len: {
        args: new Array(0, 150),
        msg: 'El lugar no puede superar los 150 caracteres'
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
  calidad: {
    type: DataTypes.STRING(50),
    allowNull: true,
    validate: {
      len: {
        args: new Array(0, 50),
        msg: 'La calidad no puede superar los 50 caracteres'
      }
    }
  },
  imagen: {
    type: DataTypes.BLOB('long'),
    allowNull: true
  }
}, {
  tableName: 'tabla_runa',
  timestamps: false
});

module.exports = Runa;