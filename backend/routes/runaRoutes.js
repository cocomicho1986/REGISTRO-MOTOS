// backend/routes/runaRoutes.js
const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/jwtAuth');
const runaController = require('../controllers/runaController');

// Rutas públicas (solo lectura)
router.get('/', runaController.listarPublica);
router.get('/:id', runaController.obtenerPorId);

// Rutas protegidas
router.post('/', requireAuth, runaController.crear);
router.put('/:id', requireAuth, runaController.actualizar);
router.delete('/:id', requireAuth, runaController.borrar);

// Reiniciar tabla (solo admin)
router.post('/reset', requireAuth, runaController.resetearTabla);

module.exports = router;