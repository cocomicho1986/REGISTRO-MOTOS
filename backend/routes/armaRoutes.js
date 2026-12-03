// backend/routes/armaRoutes.js
const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/jwtAuth');
const armaController = require('../controllers/armaController');

// Rutas públicas (solo lectura)
router.get('/', armaController.listarPublica);
router.get('/:id', armaController.obtenerPorId);

// Rutas protegidas
router.post('/', requireAuth, armaController.crear);
router.put('/:id', requireAuth, armaController.actualizar);
router.delete('/:id', requireAuth, armaController.borrar);

// Reiniciar tabla (solo admin)
router.post('/reset', requireAuth, armaController.resetearTabla);

module.exports = router;