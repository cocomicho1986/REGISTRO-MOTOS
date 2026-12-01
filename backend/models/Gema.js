// backend/models/Gema.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Gema = sequelize.define('tabla_gema', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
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
  forma: {
    type: DataTypes.STRING(30),
    allowNull: false,
    defaultValue: 'Radial',
    validate: {
      isIn: {
        args: new Array(new Array('Radial', 'Triangular', 'Menguada', 'Circular', 'Sin forma')),
        msg: 'Forma no válida'
      }
    }
  },
  fisica: {
    type: DataTypes.STRING(5),
    allowNull: false,
    defaultValue: 'Si',
    validate: {
      isIn: {
        args: new Array(new Array('Si', 'No')),
        msg: 'El campo física debe ser Si o No'
      }
    }
  },
  calidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
    validate: {
      min: {
        args: 1,
        msg: 'La calidad mínima es 1'
      },
      max: {
        args: 20,
        msg: 'La calidad máxima es 20'
      }
    }
  },
  imagen: {
    type: DataTypes.BLOB('long'),
    allowNull: true
  }
}, {
  tableName: 'tabla_gema',
  timestamps: false
});

module.exports = Gema;