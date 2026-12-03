// backend/routes/rocaRoutes.js
const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/jwtAuth');
const rocaController = require('../controllers/rocaController');

// Rutas públicas (solo lectura)
router.get('/', rocaController.listarPublica);
router.get('/:id', rocaController.obtenerPorId);

// Rutas protegidas
router.post('/', requireAuth, rocaController.crear);
router.put('/:id', requireAuth, rocaController.actualizar);
router.delete('/:id', requireAuth, rocaController.borrar);

// Reiniciar tabla (solo admin)
router.post('/reset', requireAuth, rocaController.resetearTabla);

module.exports = router;