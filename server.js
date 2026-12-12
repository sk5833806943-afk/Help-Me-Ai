
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Gemini API Key
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// वेबसाइट का मुख्य पेज
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// सर्वर की स्थिति
app.get("/api/status", (req, res) => {
  res.json({
    app: "Help-Me-Ai",
    server: "online",
    aiConfigured: Boolean(GEMINI_API_KEY),
    aiProvider: "Google Gemini"
  });
});

// Gemini AI चैट
app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body?.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "अपना सवाल लिखें।"
      });
    }

    if (!GEMINI_API_KEY) {
      return res.status(503).json({
        error: "GEMINI_API_KEY सेट नहीं है।"
      });
    }

    // Gemini SDK
    const { GoogleGenAI } = await import("@google/genai");

    const ai = new GoogleGenAI({
      apiKey: GEMINI_API_KEY
    });

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction:
          "You are Help-Me-Ai. Answer clearly, helpfully and in the user's language."
      }
    });

    res.json({
      reply: response.text || "माफ कीजिए, कोई जवाब नहीं मिला।"
    });

  } catch (error) {
    // असली Error Logs में दिखाएँ
    console.error("GEMINI ERROR DETAILS:", {
      name: error.name,
      message: error.message,
      status: error.status,
      stack: error.stack
    });

    res.status(500).json({
      error: "Gemini AI जवाब नहीं दे पाया।",
      details: error.message || "Unknown error"
    });
  }
});

// सर्वर चालू करें
app.listen(PORT, () => {
  console.log("Help-Me-Ai running on port " + PORT);
});
