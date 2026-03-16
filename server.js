// server.js
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import OpenAI from "openai";

const app = express();
const port = 3000;

// Initialize OpenAI using the API key from .env
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(cors());
app.use(bodyParser.json());

// Endpoint to handle AI conversation
app.post("/chat", async (req, res) => {
  try {
    const { npcName, npcPersonality, conversation, playerMessage } = req.body;

    // Build prompt for AI
    const prompt = `
You are ${npcName}, a ${npcPersonality}.
You are talking to a detective player.
The previous conversation: ${conversation.join("\n")}
The player says: "${playerMessage}"
Respond naturally and in-character.
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
      max_tokens: 150
    });

    const aiReply = response.choices[0].message.content.trim();
    res.json({ reply: aiReply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI request failed" });
  }
});

app.listen(port, () => {
  console.log(`AI server running at http://localhost:${port}`);
});