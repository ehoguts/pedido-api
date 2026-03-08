const orderService = require("../services/orderService");

async function createOrder(req, res) {
  try {
    const order = await orderService.createOrder(req.body);

    return res.status(201).json({
      message: "Pedido criado com sucesso.",
      data: order
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
}

async function getOrderById(req, res) {
  try {
    const { orderId } = req.params;
    const order = await orderService.getOrderById(orderId);

    if (!order) {
      return res.status(404).json({
        message: "Pedido não encontrado."
      });
    }

    return res.status(200).json(order);
  } catch (error) {
    return res.status(500).json({
      message: "Erro interno ao buscar pedido."
    });
  }
}

async function getAllOrders(req, res) {
  try {
    const orders = await orderService.getAllOrders();
    return res.status(200).json(orders);
  } catch (error) {
    return res.status(500).json({
      message: "Erro interno ao listar pedidos."
    });
  }
}

async function updateOrder(req, res) {
  try {
    const { orderId } = req.params;
    const updated = await orderService.updateOrder(orderId, req.body);

    if (!updated) {
      return res.status(404).json({
        message: "Pedido não encontrado para atualização."
      });
    }

    return res.status(200).json({
      message: "Pedido atualizado com sucesso."
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
}

async function deleteOrder(req, res) {
  try {
    const { orderId } = req.params;
    const deleted = await orderService.deleteOrder(orderId);

    if (!deleted) {
      return res.status(404).json({
        message: "Pedido não encontrado para remoção."
      });
    }

    return res.status(200).json({
      message: "Pedido removido com sucesso."
    });
  } catch (error) {
    return res.status(500).json({
      message: "Erro interno ao remover pedido."
    });
  }
}

module.exports = {
  createOrder,
  getOrderById,
  getAllOrders,
  updateOrder,
  deleteOrder
};