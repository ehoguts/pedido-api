const db = require("../config/database");

function create(order) {
  return new Promise((resolve, reject) => {
    const query = `
      INSERT INTO orders (orderId, value, creationDate, items)
      VALUES (?, ?, ?, ?)
    `;

    db.run(
      query,
      [
        order.orderId,
        order.value,
        order.creationDate,
        JSON.stringify(order.items)
      ],
      function (err) {
        if (err) {
          return reject(err);
        }

        resolve({
          id: this.lastID,
          ...order
        });
      }
    );
  });
}

function findByOrderId(orderId) {
  return new Promise((resolve, reject) => {
    const query = `SELECT * FROM orders WHERE orderId = ?`;

    db.get(query, [orderId], (err, row) => {
      if (err) {
        return reject(err);
      }

      if (!row) {
        return resolve(null);
      }

      resolve({
        id: row.id,
        orderId: row.orderId,
        value: row.value,
        creationDate: row.creationDate,
        items: JSON.parse(row.items)
      });
    });
  });
}

function findAll() {
  return new Promise((resolve, reject) => {
    const query = `SELECT * FROM orders ORDER BY id DESC`;

    db.all(query, [], (err, rows) => {
      if (err) {
        return reject(err);
      }

      const orders = rows.map((row) => ({
        id: row.id,
        orderId: row.orderId,
        value: row.value,
        creationDate: row.creationDate,
        items: JSON.parse(row.items)
      }));

      resolve(orders);
    });
  });
}

function update(orderId, updatedOrder) {
  return new Promise((resolve, reject) => {
    const query = `
      UPDATE orders
      SET value = ?, creationDate = ?, items = ?
      WHERE orderId = ?
    `;

    db.run(
      query,
      [
        updatedOrder.value,
        updatedOrder.creationDate,
        JSON.stringify(updatedOrder.items),
        orderId
      ],
      function (err) {
        if (err) {
          return reject(err);
        }

        resolve(this.changes > 0);
      }
    );
  });
}

function remove(orderId) {
  return new Promise((resolve, reject) => {
    const query = `DELETE FROM orders WHERE orderId = ?`;

    db.run(query, [orderId], function (err) {
      if (err) {
        return reject(err);
      }

      resolve(this.changes > 0);
    });
  });
}

module.exports = {
  create,
  findByOrderId,
  findAll,
  update,
  remove
};