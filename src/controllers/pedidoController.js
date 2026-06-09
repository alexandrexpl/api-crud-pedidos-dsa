const pedidoService = require('../services/pedidoService');

async function criar(req, res) {
    try {
        const novoPedido = await pedidoService.criarPedido(req.body);
        res.status(201).json(novoPedido);
    } catch (error) {
        res.status(400).json({ erro: error.message });
    }
}

async function listar(req, res) {
    try {
        const { situacao } = req.query;
        const pedidos = await pedidoService.listarPedidos(situacao);
        res.status(200).json(pedidos);
    } catch (error) {
        res.status(400).json({ erro: error.message });
    }
}

async function consultar(req, res) {
    try {
        const { codigo } = req.params;
        const pedido = await pedidoService.consultarPedido(codigo);
        res.status(200).json(pedido);
    } catch (error) {
        const status = error.message.includes("não encontrado") ? 404 : 400;
        res.status(status).json({ erro: error.message });
    }
}

async function atualizarStatus(req, res) {
    try {
        const { codigo } = req.params;
        const { situacao } = req.body;
        const pedidoAtualizado = await pedidoService.atualizarSituacaoPedido(codigo, situacao);
        res.status(200).json(pedidoAtualizado);
    } catch (error) {
        const status = error.message.includes("não encontrado") ? 404 : 400;
        res.status(status).json({ erro: error.message });
    }
}

async function deletar(req, res) {
    try {
        const { codigo } = req.params;
        await pedidoService.deletarPedido(codigo);
        res.status(204).send();
    } catch (error) {
        const status = error.message.includes("não encontrado") ? 404 : 400;
        res.status(status).json({ erro: error.message });
    }
}

module.exports = { criar, listar, consultar, atualizarStatus, deletar };