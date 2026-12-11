
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json({ limit: "20kb" }));

const PORT = process.env.PORT || 3000;

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

app.get("/", (req, res) => {
  res.send("Help-Me-Ai Server is running!");
});

app.get("/api/status", (req, res) => {
  res.json({
    app: "Help-Me-Ai",
    server: "online",
    aiConfigured: Boolean(client)
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const question = req.body.message;

    if (!question || typeof question !== "string") {
      return res.status(400).json({
        error: "अपना सवाल लिखें।"
      });
    }

    if (question.length > 4000) {
      return res.status(400).json({
        error: "सवाल बहुत लंबा है।"
      });
    }

    if (!client) {
      return res.status(503).json({
        error: "AI सर्वर की API सेटिंग अभी पूरी नहीं हुई है।"
      });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions:
        "You are Help-Me-Ai, a friendly educational assistant. " +
        "Help students learn, understand coding, study and build projects. " +
        "Answer in the language used by the student. " +
        "Explain things clearly and step by step.",
      input: question
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("AI Error:", error.message);

    res.status(500).json({
      error: "अभी AI जवाब नहीं दे पा रहा है। कृपया दोबारा कोशिश करें।"
    });
  }
});

app.listen(PORT, () => {
  console.log("Help-Me-Ai server running on port " + PORT);
});
