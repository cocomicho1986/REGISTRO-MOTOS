// backend/controllers/gemaController.js
const { Op } = require('sequelize');
const { Gema } = require('../models');
const sequelize = require('../config/database');

const procesarImagen = (gema) => {
  if (!gema) return null;
  const gemaObj = gema.toJSON ? gema.toJSON() : { ...gema };

  if (gemaObj.imagen) {
    if (typeof gemaObj.imagen === 'string' && gemaObj.imagen.startsWith('data:image')) {
      return gemaObj;
    }

    if (typeof gemaObj.imagen === 'object' && gemaObj.imagen.type === 'Buffer' && Array.isArray(gemaObj.imagen.data)) {
      const buffer = Buffer.from(gemaObj.imagen.data);
      const str = buffer.toString('utf8');
      gemaObj.imagen = str.startsWith('data:image')
        ? str
        : `data:image/jpeg;base64,${buffer.toString('base64')}`;
      return gemaObj;
    }

    if (Buffer.isBuffer(gemaObj.imagen)) {
      const str = gemaObj.imagen.toString('utf8');
      gemaObj.imagen = str.startsWith('data:image')
        ? str
        : `data:image/jpeg;base64,${gemaObj.imagen.toString('base64')}`;
      return gemaObj;
    }

    if (typeof gemaObj.imagen === 'string') {
      gemaObj.imagen = `data:image/jpeg;base64,${gemaObj.imagen}`;
      return gemaObj;
    }
  }

  return gemaObj;
};

// Filtro unificado por nombre, lugar, forma, física, efecto, calidad o piso
const construirFiltroBusqueda = (busqueda) => {
  if (!busqueda) return {};
  const condiciones = [
    { nombre: { [Op.like]: `%${busqueda}%` } },
    { lugar:  { [Op.like]: `%${busqueda}%` } },
    { sub:    { [Op.like]: `%${busqueda}%` } },
    { forma:  { [Op.like]: `%${busqueda}%` } },
    { fisica: { [Op.like]: `%${busqueda}%` } },
    { efecto: { [Op.like]: `%${busqueda}%` } },
  ];

  // Si el usuario escribió un número (ej: 3 o 15), buscamos por calidad o piso exacto
  const num = Number(busqueda);
  if (!Number.isNaN(num)) {
    condiciones.push({ calidad: num });
    condiciones.push({ piso: num });
  }

  return { [Op.or]: condiciones };
};

exports.listarPublica = async (req, res) => {
  try {
    const where = construirFiltroBusqueda(req.query.busqueda);
    const gemas = await Gema.findAll({ where });
    const gemasProcesadas = gemas.map(procesarImagen);
    res.json({ gemas: gemasProcesadas });
  } catch (error) {
    console.error('Error en listarPublica gemas:', error);
    res.status(500).json({ error: 'Error al obtener la lista de gemas' });
  }
};

exports.listarAdmin = async (req, res) => {
  try {
    const where = construirFiltroBusqueda(req.query.busqueda);
    const gemas = await Gema.findAll({ where });
    const gemasProcesadas = gemas.map(procesarImagen);
    res.json({ gemas: gemasProcesadas });
  } catch (error) {
    console.error('Error en listarAdmin gemas:', error);
    res.status(500).json({ error: 'Error al obtener la lista de gemas' });
  }
};

exports.crear = async (req, res) => {
  try {
    const datos = {
      nombre: req.body.nombre || 'Caliz aflijido Loran',
      lugar: req.body.lugar,
      piso: Number(req.body.piso) || 1,
      sub: req.body.sub || 'pre-boss',
      forma: req.body.forma,
      fisica: req.body.fisica,
      calidad: Number(req.body.calidad) || 1,
      efecto: req.body.efecto,
      imagen: req.body.imagen
    };
    const gema = await Gema.create(datos);
    res.status(201).json(procesarImagen(gema));
  } catch (error) {
    console.error('Error en crear gema:', error);
    res.status(400).json({ error: error.errors?.[0]?.message || 'Error al crear la gema' });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;

    const gemaExistente = await Gema.findByPk(id);
    if (!gemaExistente) {
      return res.status(404).json({ error: 'Gema no encontrada' });
    }

    const datos = {
      nombre: req.body.nombre || gemaExistente.nombre,
      lugar: req.body.lugar,
      piso: Number(req.body.piso) || gemaExistente.piso || 1,
      sub: req.body.sub || gemaExistente.sub || 'pre-boss',
      forma: req.body.forma,
      fisica: req.body.fisica,
      calidad: Number(req.body.calidad) || 1,
      efecto: req.body.efecto,
      imagen: req.body.imagen !== undefined ? req.body.imagen : gemaExistente.imagen
    };

    await Gema.update(datos, { where: { id } });

    const gemaActualizada = await Gema.findByPk(id);
    res.json(procesarImagen(gemaActualizada));
  } catch (error) {
    console.error('Error en actualizar gema:', error);
    res.status(400).json({ error: error.errors?.[0]?.message || 'Error al actualizar la gema' });
  }
};

exports.borrar = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Gema.destroy({ where: { id } });
    if (deleted) {
      res.json({ message: 'Gema eliminada correctamente' });
    } else {
      res.status(404).json({ error: 'Gema no encontrada' });
    }
  } catch (error) {
    console.error('Error en borrar gema:', error);
    res.status(400).json({ error: 'Error al eliminar la gema' });
  }
};

exports.obtenerPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const gema = await Gema.findByPk(id);
    if (gema) {
      res.json(procesarImagen(gema));
    } else {
      res.status(404).json({ error: 'Gema no encontrada' });
    }
  } catch (error) {
    console.error('Error al obtener gema por ID:', error);
    res.status(500).json({ error: 'Error al obtener la gema' });
  }
};

exports.resetearTabla = async (req, res) => {
  try {
    await sequelize.query('TRUNCATE TABLE tabla_gema');
    res.json({ message: '✅ Tabla de gemas reiniciada. El próximo ID será 1.' });
  } catch (error) {
    console.error('Error al reiniciar tabla de gemas:', error.message);
    res.status(500).json({ error: '❌ No se pudo reiniciar la tabla.' });
  }
};