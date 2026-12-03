// backend/controllers/rocaController.js
const { Op } = require('sequelize');
const { Roca } = require('../models');
const sequelize = require('../config/database');

const procesarImagen = (roca) => {
  if (!roca) return null;
  const rocaObj = roca.toJSON ? roca.toJSON() : { ...roca };

  if (rocaObj.imagen) {
    if (typeof rocaObj.imagen === 'string' && rocaObj.imagen.startsWith('data:image')) {
      return rocaObj;
    }

    if (typeof rocaObj.imagen === 'object' && rocaObj.imagen.type === 'Buffer' && Array.isArray(rocaObj.imagen.data)) {
      const buffer = Buffer.from(rocaObj.imagen.data);
      const str = buffer.toString('utf8');
      rocaObj.imagen = str.startsWith('data:image')
        ? str
        : `data:image/jpeg;base64,${buffer.toString('base64')}`;
      return rocaObj;
    }

    if (Buffer.isBuffer(rocaObj.imagen)) {
      const str = rocaObj.imagen.toString('utf8');
      rocaObj.imagen = str.startsWith('data:image')
        ? str
        : `data:image/jpeg;base64,${rocaObj.imagen.toString('base64')}`;
      return rocaObj;
    }

    if (typeof rocaObj.imagen === 'string') {
      rocaObj.imagen = `data:image/jpeg;base64,${rocaObj.imagen}`;
      return rocaObj;
    }
  }

  return rocaObj;
};

// Filtro unificado por nombre, lugar, sub o piso
const construirFiltroBusqueda = (busqueda) => {
  if (!busqueda) return {};
  const condiciones = [
    { nombre: { [Op.like]: `%${busqueda}%` } },
    { lugar:  { [Op.like]: `%${busqueda}%` } },
    { sub:    { [Op.like]: `%${busqueda}%` } },
  ];

  // Si el usuario escribió un número (ej: 3), buscamos por piso exacto
  const num = Number(busqueda);
  if (!Number.isNaN(num)) {
    condiciones.push({ piso: num });
  }

  return { [Op.or]: condiciones };
};

exports.listarPublica = async (req, res) => {
  try {
    const where = construirFiltroBusqueda(req.query.busqueda);
    const rocas = await Roca.findAll({ where });
    const rocasProcesadas = rocas.map(procesarImagen);
    res.json({ rocas: rocasProcesadas });
  } catch (error) {
    console.error('Error en listarPublica rocas:', error);
    res.status(500).json({ error: 'Error al obtener la lista de rocas' });
  }
};

exports.listarAdmin = async (req, res) => {
  try {
    const where = construirFiltroBusqueda(req.query.busqueda);
    const rocas = await Roca.findAll({ where });
    const rocasProcesadas = rocas.map(procesarImagen);
    res.json({ rocas: rocasProcesadas });
  } catch (error) {
    console.error('Error en listarAdmin rocas:', error);
    res.status(500).json({ error: 'Error al obtener la lista de rocas' });
  }
};

exports.crear = async (req, res) => {
  try {
    const datos = {
      nombre: req.body.nombre || 'roca',
      lugar: req.body.lugar,
      piso: Number(req.body.piso) || 1,
      sub: req.body.sub || 'pre-boss',
      imagen: req.body.imagen
    };
    const roca = await Roca.create(datos);
    res.status(201).json(procesarImagen(roca));
  } catch (error) {
    console.error('Error en crear roca:', error);
    res.status(400).json({ error: error.errors?.[0]?.message || 'Error al crear la roca' });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;

    const rocaExistente = await Roca.findByPk(id);
    if (!rocaExistente) {
      return res.status(404).json({ error: 'Roca no encontrada' });
    }

    const datos = {
      nombre: req.body.nombre || rocaExistente.nombre,
      lugar: req.body.lugar,
      piso: Number(req.body.piso) || rocaExistente.piso || 1,
      sub: req.body.sub || rocaExistente.sub || 'pre-boss',
      imagen: req.body.imagen !== undefined ? req.body.imagen : rocaExistente.imagen
    };

    await Roca.update(datos, { where: { id } });

    const rocaActualizada = await Roca.findByPk(id);
    res.json(procesarImagen(rocaActualizada));
  } catch (error) {
    console.error('Error en actualizar roca:', error);
    res.status(400).json({ error: error.errors?.[0]?.message || 'Error al actualizar la roca' });
  }
};

exports.borrar = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Roca.destroy({ where: { id } });
    if (deleted) {
      res.json({ message: 'Roca eliminada correctamente' });
    } else {
      res.status(404).json({ error: 'Roca no encontrada' });
    }
  } catch (error) {
    console.error('Error en borrar roca:', error);
    res.status(400).json({ error: 'Error al eliminar la roca' });
  }
};

exports.obtenerPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const roca = await Roca.findByPk(id);
    if (roca) {
      res.json(procesarImagen(roca));
    } else {
      res.status(404).json({ error: 'Roca no encontrada' });
    }
  } catch (error) {
    console.error('Error al obtener roca por ID:', error);
    res.status(500).json({ error: 'Error al obtener la roca' });
  }
};

exports.resetearTabla = async (req, res) => {
  try {
    await sequelize.query('TRUNCATE TABLE tabla_roca');
    res.json({ message: '✅ Tabla de rocas reiniciada. El próximo ID será 1.' });
  } catch (error) {
    console.error('Error al reiniciar tabla de rocas:', error.message);
    res.status(500).json({ error: '❌ No se pudo reiniciar la tabla.' });
  }
};