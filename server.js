const express = require("express");
const OpenAI = require("openai");

const app = express();
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.json({ limit: "20kb" }));
app.use(express.static(__dirname));

app.post("/api/chat", async (req, res) => {
  try {
    const question = String(req.body.question || "").trim();
    const language = String(req.body.language || "Hindi");

    if (!question || question.length > 2000) {
      return res.status(400).json({
        error: "Please enter a valid question."
      });
    }

    const response = await client.responses.create({
      model: "gpt-5.5",
      tools: [{ type: "web_search" }],
      instructions:
        "You are Nisha AI. Reply helpfully in " +
        language + ". Keep answers clear and friendly.",
      input: question
    });

    res.json({ answer: response.output_text });
  } catch (error) {
    console.error("Nisha AI error:", error.message);
    res.status(500).json({
      error: "अभी जवाब नहीं मिल पाया। कृपया बाद में कोशिश करें।"
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Nisha AI server is running");
});
