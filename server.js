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

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.error("ERROR: OPENAI_API_KEY Environment Variable सेट नहीं है।");
      return res.status(500).json({
        error: "सर्वर पर OPENAI_API_KEY सेट नहीं है। Render Environment चेक करें।",
      });
    }

    // OpenAI Chat Completions API कॉल
    const model = "gpt-6-luna";
    const endpoint = "https://api.openai.com/v1/chat/completions";

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "आप 'Help-Me-Ai' हैं। यूज़र जिस भाषा या शैली में बात करे (हिंदी, Hinglish या इंग्लिश), उसी में विनम्र और मददगार जवाब दें।",
          },
          {
            role: "user",
            content: message.trim(),
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenAI API Error Status:", response.status);
      console.error("OpenAI API Error Details:", JSON.stringify(data, null, 2));

      return res.status(response.status).json({
        error:
          data?.error?.message ||
          `OpenAI API से एरर आया (Status ${response.status})। Render Logs देखें।`,
      });
    }

    const replyText =
      data?.choices?.[0]?.message?.content ||
      "माफ़ कीजिए, कोई जवाब नहीं मिल पाया।";

    return res.json({ reply: replyText });
  } catch (err) {
    console.error("Unexpected Server Error:", err);
    return res.status(500).json({
      error: "AI जवाब नहीं दे पाया। Render Logs देखें।",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
