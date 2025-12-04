const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

// File where messages are stored
const DATA_FILE = path.join(__dirname, "messages.json");

// Middleware
app.use(express.static(path.join(__dirname, "public"))); // serve HTML/CSS
app.use(express.json()); // read JSON from POST body

// Helper: load messages from messages.json
function loadMessages() {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(data);
  } catch (err) {
    // if file missing/invalid, just return empty array
    return [];
  }
}

// Helper: save messages to messages.json
function saveMessages(messages) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(messages, null, 2));
}

// API: get all messages
app.get("/api/messages", (req, res) => {
  const messages = loadMessages();
  res.json(messages);
});

// API: add a new message
app.post("/api/messages", (req, res) => {
  const { name, text } = req.body;

  if (!name || !text) {
    return res.status(400).json({ error: "Name and message are required" });
  }

  const messages = loadMessages();

  const newMessage = {
    id: Date.now(),
    name,
    text,
    createdAt: new Date().toISOString(),
  };

  messages.push(newMessage);
  saveMessages(messages);

  res.status(201).json(newMessage);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});