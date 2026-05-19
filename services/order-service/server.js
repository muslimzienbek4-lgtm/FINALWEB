const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const client = require("prom-client");

const app = express();
const PORT = process.env.PORT || 4003;

app.use(cors());
app.use(express.json());

client.collectDefaultMetrics();

const pool = new Pool({
  host: process.env.DB_HOST || "db",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "mydb",
  port: 5432
});

app.get("/health", (req, res) => {
  res.json({ service: "order-service", status: "UP" });
});

app.post("/orders", async (req, res) => {
  const { product_id, quantity } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO orders (product_id, quantity) VALUES ($1, $2) RETURNING *",
      [product_id, quantity]
    );

    res.status(201).json({
      message: "Order created successfully",
      order: result.rows[0]
    });
  } catch (err) {
    console.error("Order Service DB Error:", err.message);
    res.status(500).json({ error: "Order creation failed" });
  }
});

app.get("/orders", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM orders");
    res.json(result.rows);
  } catch (err) {
    console.error("Order Service DB Error:", err.message);
    res.status(500).json({ error: "DB error" });
  }
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(PORT, () => {
  console.log(`Order Service running on port ${PORT}`);
});