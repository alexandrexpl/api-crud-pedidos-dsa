const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedidoController');

router.post('/pedidos', pedidoController.criar);
router.get('/pedidos', pedidoController.listar);
router.get('/pedidos/:codigo', pedidoController.consultar);
router.patch('/pedidos/:codigo/situacao', pedidoController.atualizarStatus);
router.delete('/pedidos/:codigo', pedidoController.deletar);

module.exports = router;