const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// हेल्थ चेक राउट ("Server Online | AI Ready" के लिए)
app.get("/health", (req, res) => {
  res.json({ status: "Server Online | AI Ready" });
});

// चैट राउट
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "कृपया कोई सवाल लिखें या बोलें।" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("ERROR: GEMINI_API_KEY Environment Variable सेट नहीं है।");
      return res.status(500).json({
        error: "सर्वर पर GEMINI_API_KEY सेट नहीं है। Render Environment चेक करें।",
      });
    }

    // Gemini REST API कॉल
    const model = "gemini-2.5-flash";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text: "आप 'Help-Me-Ai' हैं। यूज़र जिस भाषा या शैली में बात करे (हिंदी, Hinglish या इंग्लिश), उसी में विनम्र और मददगार जवाब दें।",
            },
          ],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: message.trim() }],
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      // असली एरर Render Logs में प्रिंट करें
      console.error("Gemini API Error Status:", response.status);
      console.error("Gemini API Error Details:", JSON.stringify(data, null, 2));

      return res.status(response.status).json({
        error:
          data?.error?.message ||
          `AI API से एरर आया (Status ${response.status})। Render Logs देखें।`,
      });
    }

    const replyText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "माफ़ कीजिए, कोई जवाब नहीं मिल पाया।";

    return res.json({ reply: replyText });
  } catch (err) {
    // नेटवर्क या अनपेक्षित एरर Render Logs में देखें
    console.error("Unexpected Server Error:", err);
    return res.status(500).json({
      error: "AI जवाब नहीं दे पाया। Render Logs देखें।",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
