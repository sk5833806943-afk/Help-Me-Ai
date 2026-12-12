
const express = require("express");
const cors = require("cors");
const path = require("path");
const OpenAI = require("openai");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.static(__dirname));

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    })
  : null;

// Home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Server status
app.get("/api/status", (req, res) => {
  res.json({
    app: "Help-Me-Ai",
    server: "online",
    aiConfigured: Boolean(client),
    voiceSupported: true
  });
});

// AI Chat API
app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body?.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "कृपया अपना सवाल लिखें।"
      });
    }

    if (message.length > 10000) {
      return res.status(400).json({
        error: "आपका संदेश बहुत लंबा है।"
      });
    }

    if (!client) {
      return res.status(503).json({
        error: "AI API Key सेट नहीं है।"
      });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions:
        "You are Help-Me-Ai, a helpful educational assistant. Answer clearly in the user's language.",
      input: message.trim()
    });

    const reply = response.output_text;

    if (!reply) {
      return res.status(500).json({
        error: "AI से खाली जवाब मिला।"
      });
    }

    res.json({ reply });

  } catch (error) {
    console.error("AI Error:", error);

    res.status(500).json({
      error: "AI जवाब नहीं दे पाया। कृपया Render Logs देखें।"
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log("Help-Me-Ai running on port " + PORT);
});
