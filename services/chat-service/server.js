const express = require("express");
const cors = require("cors");
const client = require("prom-client");

const app = express();
const PORT = process.env.PORT || 4005;

app.use(cors());
app.use(express.json());

client.collectDefaultMetrics();

let messages = [];

app.get("/health", (req, res) => {
  res.json({ service: "chat-service", status: "UP" });
});

app.get("/messages", (req, res) => {
  res.json(messages);
});

app.post("/messages", (req, res) => {
  const { user, message } = req.body;

  const newMessage = {
    id: messages.length + 1,
    user,
    message,
    createdAt: new Date()
  };

  messages.push(newMessage);

  res.status(201).json({
    message: "Message sent",
    data: newMessage
  });
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(PORT, () => {
  console.log(`Chat Service running on port ${PORT}`);
});