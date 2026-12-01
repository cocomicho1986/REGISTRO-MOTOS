// backend/routes/gemaRoutes.js
const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/jwtAuth');
const gemaController = require('../controllers/gemaController');

// Rutas públicas (solo lectura)
router.get('/', gemaController.listarPublica);
router.get('/:id', gemaController.obtenerPorId);

// Rutas protegidas
router.post('/', requireAuth, gemaController.crear);
router.put('/:id', requireAuth, gemaController.actualizar);
router.delete('/:id', requireAuth, gemaController.borrar);

// Reiniciar tabla (solo admin)
router.post('/reset', requireAuth, gemaController.resetearTabla);

module.exports = router;