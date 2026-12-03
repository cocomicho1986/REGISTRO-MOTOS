// backend/models/Gema.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Gema = sequelize.define('tabla_gema', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'Caliz aflijido Loran',
    validate: {
      isIn: {
        args: new Array(new Array(
          'Caliz aflijido Loran',
          'Pthumero ihil',
          'Loran inferior',
          // Descomentá y completá acá los 15 cálices restantes (acordate de agregar una coma al final de 'Loran inferior'):
           'Caliz de pthumeru central',
   'Cáliz de Pthumeru inferior',
   'Cáliz de trastumba',
   'Cáliz de trastumba inferior',
   'Cáliz profanado',
   'Cáliz raíz del afligido Loran',
   'Cáliz raíz del afligido Loran inferior',
   'Cáliz raíz de Loran inferior siniestro',
   'Cáliz raíz de Pthumeru',
   'Cáliz raíz de Pthumeru central',
   'Cáliz raíz de Pthumeru Ihil',
   'Cáliz raíz de Pthumeru Ihil siniestro',
   'Caliz raiz de Pthumeru inferior',
   'Caliz raiz de Pthumeru inferior siniestro',
   'Caliz raiz de trastumba',
   'Caliz raiz de trastumba inferior',
   'Caliz raiz de trastumba siniestro',
   'Caliz raiz maldito y profanado',
   'Gran caliz de Isz',
   'Gran caliz de Isz siniestro',
   'Gran caliz de Pthumeru Ihil',
        )),
        msg: 'Nombre de cáliz no válido'
      }
    }
  },

  lugar: {
    type: DataTypes.STRING(150),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'El lugar o glifo es obligatorio' },
      len: { args: [2, 150], msg: 'El lugar debe tener entre 2 y 150 caracteres' }
    }
  },
  piso: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
    validate: {
      min: { args: 1, msg: 'El piso mínimo es 1' },
      max: { args: 5, msg: 'El piso máximo es 5' }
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
  forma: {
    type: DataTypes.STRING(30),
    allowNull: false,
    defaultValue: 'Radial',
    validate: {
      isIn: { args: [['Radial', 'Triangular', 'Menguada', 'Circular', 'Sin forma']], msg: 'Forma no válida' }
    }
  },
  fisica: {
    type: DataTypes.STRING(5),
    allowNull: false,
    defaultValue: 'Si',
    validate: {
      isIn: { args: [['Si', 'No']], msg: 'El campo física debe ser Si o No' }
    }
  },
  calidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
    validate: {
      min: { args: 1, msg: 'La calidad mínima es 1' },
      max: { args: 20, msg: 'La calidad máxima es 20' }
    }
  },
  efecto: {
    type: DataTypes.STRING(30),
    allowNull: false,
    defaultValue: 'avezado',
    validate: {
      isIn: { args: [['avezado', 'ataque', 'curacion', 'veneno', 'otro']], msg: 'Efecto no válido' }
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