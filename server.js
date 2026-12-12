
const express = require("express");
const cors = require("cors");
const path = require("path");
const OpenAI = require("openai");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

// वेबसाइट का मुख्य पेज
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// सर्वर की स्थिति
app.get("/api/status", (req, res) => {
  res.json({
    app: "Help-Me-Ai",
    server: "online",
    aiConfigured: Boolean(client)
  });
});

// AI चैट
app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body?.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "अपना सवाल लिखें।" });
    }

    if (!client) {
      return res.status(503).json({
        error: "OPENAI_API_KEY सेट नहीं है।"
      });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions: "You are Help-Me-Ai. Answer clearly in the user's language.",
      input: message
    });

    res.json({ reply: response.output_text });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({
      error: "AI जवाब नहीं दे पाया। Render Logs देखें।"
    });
  }
});

app.listen(PORT, () => {
  console.log("Help-Me-Ai running on port " + PORT);
});
