let pedidos = [];
let currentCodigo = 1;

async function salvar(pedidoData) {
    const novoPedido = {
        codigo: currentCodigo++,
        dataHora: new Date(),
        situacao: "aberto",
        clienteCpf: pedidoData.clienteCpf,
        clienteNome: pedidoData.clienteNome,
        produtoNome: pedidoData.produtoNome,
        produtoPreco: pedidoData.produtoPreco
    };
    pedidos.push(novoPedido);
    return novoPedido;
}

async function buscarTodos() {
    return pedidos;
}

async function buscarPorCodigo(codigo) {
    return pedidos.find(function (pedido) {
        return (pedido.codigo === codigo);
    });
}

async function atualizarSituacao(codigo, novaSituacao) {
    const pedido = await buscarPorCodigo(codigo);

    if (pedido) {
        pedido.situacao = novaSituacao;
    }
    return pedido;
}

async function deletar(codigo) {
    const index = pedidos.findIndex(function (pedido) {
        return (pedido.codigo === codigo);
    });

    if (index !== -1) {
        pedidos.splice(index, 1);
        return true;
    }
    return false;
};