// backend/controllers/armaController.js
const { Op } = require('sequelize');
const { Arma } = require('../models');
const sequelize = require('../config/database');

const procesarImagen = (arma) => {
  if (!arma) return null;
  const armaObj = arma.toJSON ? arma.toJSON() : { ...arma };

  if (armaObj.imagen) {
    if (typeof armaObj.imagen === 'string' && armaObj.imagen.startsWith('data:image')) {
      return armaObj;
    }

    if (typeof armaObj.imagen === 'object' && armaObj.imagen.type === 'Buffer' && Array.isArray(armaObj.imagen.data)) {
      const buffer = Buffer.from(armaObj.imagen.data);
      const str = buffer.toString('utf8');
      armaObj.imagen = str.startsWith('data:image')
        ? str
        : `data:image/jpeg;base64,${buffer.toString('base64')}`;
      return armaObj;
    }

    if (Buffer.isBuffer(armaObj.imagen)) {
      const str = armaObj.imagen.toString('utf8');
      armaObj.imagen = str.startsWith('data:image')
        ? str
        : `data:image/jpeg;base64,${armaObj.imagen.toString('base64')}`;
      return armaObj;
    }

    if (typeof armaObj.imagen === 'string') {
      armaObj.imagen = `data:image/jpeg;base64,${armaObj.imagen}`;
      return armaObj;
    }
  }

  return armaObj;
};

const construirFiltroBusqueda = (busqueda) => {
  if (!busqueda) return {};
  const condiciones = [
    { nombre: { [Op.like]: `%${busqueda}%` } },
    { lugar:  { [Op.like]: `%${busqueda}%` } },
    { sub:    { [Op.like]: `%${busqueda}%` } },
  ];

  const num = Number(busqueda);
  if (!Number.isNaN(num)) {
    condiciones.push({ piso: num });
  }

  return { [Op.or]: condiciones };
};

exports.listarPublica = async (req, res) => {
  try {
    const where = construirFiltroBusqueda(req.query.busqueda);
    const armas = await Arma.findAll({ where });
    const armasProcesadas = armas.map(procesarImagen);
    res.json({ armas: armasProcesadas });
  } catch (error) {
    console.error('Error en listarPublica armas:', error);
    res.status(500).json({ error: 'Error al obtener la lista de armas' });
  }
};

exports.listarAdmin = async (req, res) => {
  try {
    const where = construirFiltroBusqueda(req.query.busqueda);
    const armas = await Arma.findAll({ where });
    const armasProcesadas = armas.map(procesarImagen);
    res.json({ armas: armasProcesadas });
  } catch (error) {
    console.error('Error en listarAdmin armas:', error);
    res.status(500).json({ error: 'Error al obtener la lista de armas' });
  }
};

exports.crear = async (req, res) => {
  try {
    const datos = {
      nombre: req.body.nombre,
      lugar: req.body.lugar,
      piso: Number(req.body.piso) || 1,
      sub: req.body.sub || 'pre-boss',
      imagen: req.body.imagen
    };
    const arma = await Arma.create(datos);
    res.status(201).json(procesarImagen(arma));
  } catch (error) {
    console.error('Error en crear arma:', error);
    res.status(400).json({ error: error.errors?.[0]?.message || 'Error al crear el arma' });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;

    const armaExistente = await Arma.findByPk(id);
    if (!armaExistente) {
      return res.status(404).json({ error: 'Arma no encontrada' });
    }

    const datos = {
      nombre: req.body.nombre || armaExistente.nombre,
      lugar: req.body.lugar,
      piso: Number(req.body.piso) || armaExistente.piso || 1,
      sub: req.body.sub || armaExistente.sub || 'pre-boss',
      imagen: req.body.imagen !== undefined ? req.body.imagen : armaExistente.imagen
    };

    await Arma.update(datos, { where: { id } });

    const armaActualizada = await Arma.findByPk(id);
    res.json(procesarImagen(armaActualizada));
  } catch (error) {
    console.error('Error en actualizar arma:', error);
    res.status(400).json({ error: error.errors?.[0]?.message || 'Error al actualizar el arma' });
  }
};

exports.borrar = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Arma.destroy({ where: { id } });
    if (deleted) {
      res.json({ message: 'Arma eliminada correctamente' });
    } else {
      res.status(404).json({ error: 'Arma no encontrada' });
    }
  } catch (error) {
    console.error('Error en borrar arma:', error);
    res.status(400).json({ error: 'Error al eliminar el arma' });
  }
};

exports.obtenerPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const arma = await Arma.findByPk(id);
    if (arma) {
      res.json(procesarImagen(arma));
    } else {
      res.status(404).json({ error: 'Arma no encontrada' });
    }
  } catch (error) {
    console.error('Error al obtener arma por ID:', error);
    res.status(500).json({ error: 'Error al obtener el arma' });
  }
};

exports.resetearTabla = async (req, res) => {
  try {
    await sequelize.query('TRUNCATE TABLE tabla_arma');
    res.json({ message: '✅ Tabla de armas reiniciada. El próximo ID será 1.' });
  } catch (error) {
    console.error('Error al reiniciar tabla de armas:', error.message);
    res.status(500).json({ error: '❌ No se pudo reiniciar la tabla.' });
  }
};