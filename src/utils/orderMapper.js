function mapOrderPayload(payload) {
  return {
    orderId: payload.numeroPedido,
    value: payload.valorTotal,
    creationDate: payload.dataCriacao,
    items: Array.isArray(payload.itens)
      ? payload.itens.map((item) => ({
          productId: item.idItem,
          quantity: item.quantidadeItem,
          price: item.valorItem
        }))
      : []
  };
}

module.exports = { mapOrderPayload };