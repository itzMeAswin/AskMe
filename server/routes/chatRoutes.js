const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const Chat = require("../models/Chat");

const router = express.Router();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const MODELS = ["gemini-3.8-flash", "gemini-4-hydrogen", "gemini-3.5-flash-lite"];

async function generateWithFallback(contents) {
  let lastError;
  for (const model of MODELS) {
    try {
      return await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction:
            "You are AskSkull, a sharp, helpful, and friendly AI assistant. Always organize your responses neatly using clean Markdown structure: use clear section headings (###), concise bullet points with bold lead-ins, Markdown tables for comparisons, and properly labeled fenced code blocks (```language) for code. Keep paragraphs short and easy to scan.",
        },
      });
    } catch (err) {
      lastError = err;
      if (err.status === 503 || err.status === 429 || err.status === 404) {
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

// GET all saved chats for the sidebar
router.get("/chats", async (req, res) => {
  try {
    const chats = await Chat.find().sort({ updatedAt: -1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch chats" });
  }
});

// POST a message & get AskSkull's Gemini reply
router.post("/chat", async (req, res) => {
  try {
    const { chatId, messages } = req.body;

    const contents = messages.map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.text }],
    }));

    const response = await generateWithFallback(contents);
    const reply = response.text;
    const fullMessages = [...messages, { role: "model", text: reply }];

    let savedChat;
    if (chatId) {
      savedChat = await Chat.findByIdAndUpdate(
        chatId,
        { messages: fullMessages },
        { returnDocument: "after" }
      );
    } else {
      const firstPrompt = messages[0]?.text || "New Conversation";
      const title =
        firstPrompt.length > 35
          ? firstPrompt.slice(0, 35) + "..."
          : firstPrompt;

      savedChat = await Chat.create({ title, messages: fullMessages });
    }

    res.json({ reply, chat: savedChat });
  } catch (err) {
    console.error("AskSkull API Error:", err);
    res.status(500).json({ error: "AskSkull failed to generate a response." });
  }
});

// DELETE a chat
router.delete("/chats/:id", async (req, res) => {
  try {
    await Chat.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete chat" });
  }
});

module.exports = router;