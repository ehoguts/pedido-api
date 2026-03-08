const orderRepository = require("../repositories/orderRepository");
const { mapOrderPayload } = require("../utils/orderMapper");

function validateIncomingOrder(payload) {
  if (!payload.numeroPedido) {
    throw new Error("O campo 'numeroPedido' é obrigatório.");
  }

  if (payload.valorTotal == null || isNaN(payload.valorTotal)) {
    throw new Error("O campo 'valorTotal' é obrigatório e deve ser numérico.");
  }

  if (!payload.dataCriacao) {
    throw new Error("O campo 'dataCriacao' é obrigatório.");
  }

  if (!Array.isArray(payload.itens)) {
    throw new Error("O campo 'itens' deve ser um array.");
  }
}

async function createOrder(payload) {
  validateIncomingOrder(payload);

  const mappedOrder = mapOrderPayload(payload);

  const existingOrder = await orderRepository.findByOrderId(mappedOrder.orderId);
  if (existingOrder) {
    throw new Error("Já existe um pedido com esse número.");
  }

  return await orderRepository.create(mappedOrder);
}

async function getOrderById(orderId) {
  return await orderRepository.findByOrderId(orderId);
}

async function getAllOrders() {
  return await orderRepository.findAll();
}

async function updateOrder(orderId, payload) {
  validateIncomingOrder(payload);

  const mappedOrder = mapOrderPayload(payload);

  const updated = await orderRepository.update(orderId, mappedOrder);
  return updated;
}

async function deleteOrder(orderId) {
  const deleted = await orderRepository.remove(orderId);
  return deleted;
}

module.exports = {
  createOrder,
  getOrderById,
  getAllOrders,
  updateOrder,
  deleteOrder
};