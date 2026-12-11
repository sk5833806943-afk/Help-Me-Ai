
const express = require("express");
const cors = require("cors");
const path = require("path");
const OpenAI = require("openai");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Home page: show the actual app
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Also allow /index.html
app.get("/index.html", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Server status
app.get("/api/status", (req, res) => {
  res.json({
    app: "Help-Me-Ai",
    server: "online",
    aiConfigured: Boolean(process.env.OPENAI_API_KEY)
  });
});

// AI Chat API
app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body && req.body.message;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please enter a message."
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "AI API key is not configured."
      });
    }

    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      input: message.trim()
    });

    const reply = response.output_text;

    if (!reply) {
      return res.status(502).json({
        error: "AI did not return a response."
      });
    }

    res.json({
      reply: reply
    });

  } catch (error) {
    console.error("AI Chat Error:", error.message);

    res.status(500).json({
      error: "AI service is temporarily unavailable. Please try again."
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Help-Me-Ai server running on port ${PORT}`);
});
