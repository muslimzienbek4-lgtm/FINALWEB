const express = require("express");
const cors = require("cors");
const client = require("prom-client");

const app = express();
const PORT = process.env.PORT || 4006;

app.use(cors());
app.use(express.json());

client.collectDefaultMetrics();

app.get("/health", (req, res) => {
  res.json({ service: "payment-service", status: "UP" });
});

app.post("/payments", (req, res) => {
  const { order_id, amount } = req.body;

  if (!order_id || !amount) {
    return res.status(400).json({ error: "order_id and amount are required" });
  }

  res.status(201).json({
    message: "Payment processed successfully",
    payment: {
      order_id,
      amount,
      status: "PAID"
    }
  });
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(PORT, () => {
  console.log(`Payment Service running on port ${PORT}`);
});