// backend/controllers/runaController.js
const { Op } = require('sequelize');
const { Runa } = require('../models');
const sequelize = require('../config/database');

const procesarImagen = (runa) => {
  if (!runa) return null;
  const runaObj = runa.toJSON ? runa.toJSON() : { ...runa };

  if (runaObj.imagen) {
    // Caso 1: Ya es un string base64 completo
    if (typeof runaObj.imagen === 'string' && runaObj.imagen.startsWith('data:image')) {
      return runaObj;
    }

    // Caso 2: Es un objeto Buffer serializado como JSON
    if (typeof runaObj.imagen === 'object' && runaObj.imagen.type === 'Buffer' && Array.isArray(runaObj.imagen.data)) {
      const buffer = Buffer.from(runaObj.imagen.data);
      const str = buffer.toString('utf8');
      runaObj.imagen = str.startsWith('data:image')
        ? str
        : `data:image/jpeg;base64,${buffer.toString('base64')}`;
      return runaObj;
    }

    // Caso 3: Es un Buffer nativo de Node.js
    if (Buffer.isBuffer(runaObj.imagen)) {
      const str = runaObj.imagen.toString('utf8');
      runaObj.imagen = str.startsWith('data:image')
        ? str
        : `data:image/jpeg;base64,${runaObj.imagen.toString('base64')}`;
      return runaObj;
    }

    // Caso 4: Es un string sin el prefijo data:image
    if (typeof runaObj.imagen === 'string') {
      runaObj.imagen = `data:image/jpeg;base64,${runaObj.imagen}`;
      return runaObj;
    }
  }

  return runaObj;
};

// Filtro unificado por nombre, lugar o calidad
const construirFiltroBusqueda = (busqueda) => {
  if (!busqueda) return {};
  return {
    [Op.or]: [
      { nombre:  { [Op.like]: `%${busqueda}%` } },
      { lugar:   { [Op.like]: `%${busqueda}%` } },
      { calidad: { [Op.like]: `%${busqueda}%` } },
    ],
  };
};

exports.listarPublica = async (req, res) => {
  try {
    const where = construirFiltroBusqueda(req.query.busqueda);
    const runas = await Runa.findAll({ where });
    const runasProcesadas = runas.map(procesarImagen);
    res.json({ runas: runasProcesadas });
  } catch (error) {
    console.error('Error en listarPublica runas:', error);
    res.status(500).json({ error: 'Error al obtener la lista de runas' });
  }
};

exports.listarAdmin = async (req, res) => {
  try {
    const where = construirFiltroBusqueda(req.query.busqueda);
    const runas = await Runa.findAll({ where });
    const runasProcesadas = runas.map(procesarImagen);
    res.json({ runas: runasProcesadas });
  } catch (error) {
    console.error('Error en listarAdmin runas:', error);
    res.status(500).json({ error: 'Error al obtener la lista de runas' });
  }
};

exports.crear = async (req, res) => {
  try {
    const runa = await Runa.create(req.body);
    res.status(201).json(procesarImagen(runa));
  } catch (error) {
    console.error('Error en crear runa:', error);
    res.status(400).json({ error: 'Error al crear la runa' });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;

    const runaExistente = await Runa.findByPk(id);
    if (!runaExistente) {
      return res.status(404).json({ error: 'Runa no encontrada' });
    }

    await Runa.update(req.body, { where: { id } });

    const runaActualizada = await Runa.findByPk(id);
    res.json(procesarImagen(runaActualizada));
  } catch (error) {
    console.error('Error en actualizar runa:', error);
    res.status(400).json({ error: 'Error al actualizar la runa' });
  }
};

exports.borrar = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Runa.destroy({ where: { id } });
    if (deleted) {
      res.json({ message: 'Runa eliminada correctamente' });
    } else {
      res.status(404).json({ error: 'Runa no encontrada' });
    }
  } catch (error) {
    console.error('Error en borrar runa:', error);
    res.status(400).json({ error: 'Error al eliminar la runa' });
  }
};

exports.obtenerPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const runa = await Runa.findByPk(id);
    if (runa) {
      res.json(procesarImagen(runa));
    } else {
      res.status(404).json({ error: 'Runa no encontrada' });
    }
  } catch (error) {
    console.error('Error al obtener runa por ID:', error);
    res.status(500).json({ error: 'Error al obtener la runa' });
  }
};

exports.resetearTabla = async (req, res) => {
  try {
    await sequelize.query('TRUNCATE TABLE tabla_runa');
    res.json({ message: '✅ Tabla de runas reiniciada. El próximo ID será 1.' });
  } catch (error) {
    console.error('Error al reiniciar tabla de runas:', error.message);
    res.status(500).json({ error: '❌ No se pudo reiniciar la tabla.' });
  }
};