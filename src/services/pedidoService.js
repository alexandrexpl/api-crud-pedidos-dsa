const repository = require('../repositories/pedidoRepository');

async function criarPedido(dados) {
    const { clienteCpf, clienteNome, produtoNome, produtoPreco } = dados;

    // validações
    if (!clienteCpf || !/^\d{9}$/.test(clienteCpf)) {
        throw new Error("O CPF do cliente é obrigatório, e deve conter apenas números e possuir 9 algarismos.");
    }
    if (!clienteNome || clienteNome.trim().length < 5) {
        throw new Error("O nome do cliente é obrigatório e deve ter pelo menos 5 caracteres.");
    }
    if (!produtoNome || produtoNome.trim().length < 5) {
        throw new Error("O nome do produto é obrigatório e deve ter pelo menos 5 caracteres.");
    }
    if (produtoPreco === undefined || typeof produtoPreco !== 'number' || produtoPreco <= 0) {
        throw new Error("O preço do produto é obrigatório e deve ser um número positivo.");
    }

    return await repository.salvar({ clienteCpf, clienteNome, produtoNome, produtoPreco });
}

async function listarPedidos(situacaoFiltro) {
    let pedidos = await repository.buscarTodos();

    if (situacaoFiltro) {
        if (!["aberto", "pago", "finalizado"].includes(situacaoFiltro)) {
            throw new Error("Filtro de situação inválido. Valores permitidos: aberto, pago, finalizado.");
        }
        pedidos = pedidos.filter(function (p) {
            return p.situacao === situacaoFiltro;
        });
    }

    return pedidos.map(function (p) {
        return {
            codigo: p.codigo,
            dataHora: p.dataHora,
            clienteNome: p.clienteNome,
            produtoNome: p.produtoNome,
            situacao: p.situacao,
            "valor total": p.produtoPreco
        };
    });
}

async function consultarPedido(codigoStr) {
    const codigo = Number(codigoStr);
    if (isNaN(codigo)) throw new Error("O código do pedido é obrigatório e deve ser um número.");

    const pedido = await repository.buscarPorCodigo(codigo);
    if (!pedido) throw new Error("Pedido não encontrado.");

    return {
        codigo: pedido.codigo,
        dataHora: pedido.dataHora,
        clienteCPF: pedido.clienteCpf,
        clienteNome: pedido.clienteNome,
        produtoNome: pedido.produtoNome,
        situacao: pedido.situacao,
        "valor total": pedido.produtoPreco
    };
}

async function atualizarSituacaoPedido(codigoStr, novaSituacao) {
    const codigo = Number(codigoStr);
    if (isNaN(codigo)) throw new Error("O código do pedido é obrigatório e deve ser um número.");

    if (!novaSituacao || !["aberto", "pago", "finalizado"].includes(novaSituacao)) {
        throw new Error("A situação é obrigatória e deve ser 'aberto', 'pago' ou 'finalizado'.");
    }

    const pedidoAtualizado = await repository.atualizarSituacao(codigo, novaSituacao);
    if (!pedidoAtualizado) throw new Error("Pedido não encontrado.");

    return pedidoAtualizado;
}

async function deletarPedido(codigoStr) {
    const codigo = Number(codigoStr);
    if (isNaN(codigo)) throw new Error("O código do pedido é obrigatório e deve ser um número.");

    const sucesso = await repository.deletar(codigo);
    if (!sucesso) throw new Error("Pedido não encontrado.");

    return sucesso;
}

module.exports = { criarPedido, listarPedidos, consultarPedido, atualizarSituacaoPedido, deletarPedido };