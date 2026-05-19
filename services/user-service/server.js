const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const client = require("prom-client");

const app = express();
const PORT = process.env.PORT || 4004;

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
  res.json({ service: "user-service", status: "UP" });
});

app.get("/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users");
    res.json(result.rows);
  } catch (err) {
    console.error("User Service DB Error:", err.message);
    res.status(500).json({ error: "DB error" });
  }
});

app.post("/users", async (req, res) => {
  const { name, email } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
      [name, email]
    );

    res.status(201).json({
      message: "User created",
      user: result.rows[0]
    });
  } catch (err) {
    console.error("User Service DB Error:", err.message);
    res.status(500).json({ error: "User creation failed" });
  }
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});