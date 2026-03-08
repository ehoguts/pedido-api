const express = require("express");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/api", orderRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "API de pedidos rodando."
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});