const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const Chat = require("../models/Chat");

const router = express.Router();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// GET all saved chats for the sidebar
router.get("/chats", async (req, res) => {
  try {
    const chats = await Chat.find().sort({ updatedAt: -1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch chats" });
  }
});

// POST a message & get AskMe's Gemini reply
router.post("/chat", async (req, res) => {
  try {
    const { chatId, messages } = req.body;

    const contents = messages.map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.text }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents,
      config: {
        systemInstruction:
          "You are AskMe, a sharp, helpful, and concise AI assistant.",
      },
    });

    const reply = response.text;
    const fullMessages = [...messages, { role: "model", text: reply }];

    let savedChat;
    if (chatId) {
      savedChat = await Chat.findByIdAndUpdate(
        chatId,
        { messages: fullMessages },
        { new: true }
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
    console.error("AskMe API Error:", err);
    res.status(500).json({ error: "AskMe failed to generate a response." });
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