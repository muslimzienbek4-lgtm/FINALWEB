const express = require("express");
const cors = require("cors");
const client = require("prom-client");

const app = express();
const PORT = process.env.PORT || 4001;

app.use(cors());
app.use(express.json());

client.collectDefaultMetrics();

app.get("/health", (req, res) => {
  res.json({ service: "auth-service", status: "UP" });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@gmail.com" && password === "12345") {
    return res.json({
      success: true,
      message: "Login successful",
      token: "demo-token"
    });
  }

  res.status(401).json({
    success: false,
    message: "Invalid email or password"
  });
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(PORT, () => {
  console.log(`Auth Service running on port ${PORT}`);
});