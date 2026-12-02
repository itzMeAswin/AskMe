const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const { GoogleGenAI } = require("@google/genai");
const { OAuth2Client } = require("google-auth-library");
const Chat = require("../models/Chat");

const router = express.Router();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const GOOGLE_CLIENT_ID = (process.env.GOOGLE_CLIENT_ID || "").trim();
const oauthClient = new OAuth2Client(GOOGLE_CLIENT_ID);

const JWT_SECRET = (
  process.env.JWT_SECRET ||
  GOOGLE_CLIENT_ID ||
  "change-me-in-env"
).trim();

const MODELS = [
  "gemini-3.8-flash",
  "gemini-3.5-flash-lite",
  "gemini-4-hydrogen",
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function resolveAuthenticatedUser(req) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return { userId: "guest", isAuthenticated: false, user: null };
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    return { userId: "guest", isAuthenticated: false, user: null };
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (!decoded?.id) {
      return { userId: "guest", isAuthenticated: false, user: null };
    }
    return {
      userId: String(decoded.id),
      isAuthenticated: true,
      user: decoded,
    };
  } catch {
    return { userId: null, isAuthenticated: false, tokenInvalid: true };
  }
}

async function generateWithFallback(contents, customSystemInstruction) {
  let lastError;
  const systemInstruction =
    customSystemInstruction ||
    "You are AskSkull, a sharp, helpful, and friendly AI assistant. Always organize your responses neatly using clean Markdown structure: use clear section headings (###), concise bullet points with bold lead-ins, Markdown tables for comparisons, and properly labeled fenced code blocks (```language) for code. Keep paragraphs short and easy to scan.";

  for (const model of MODELS) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        return await ai.models.generateContent({
          model,
          contents,
          config: { systemInstruction },
        });
      } catch (err) {
        lastError = err;
        const errText = String(err.message || "");
        const isNotFound = err.status === 404 || errText.includes("404");
        const isTransient =
          err.status === 503 ||
          err.status === 429 ||
          errText.includes("503") ||
          errText.includes("429") ||
          errText.includes("UNAVAILABLE");

        if (isNotFound) break;
        if (isTransient) {
          if (attempt < 2) {
            await sleep(1200);
            continue;
          }
          break;
        }
        throw err;
      }
    }
  }
  throw lastError;
}

// Verify Google ID Token & issue signed session JWT
router.post("/auth/google", async (req, res) => {
  try {
    const { credential } = req.body || {};
    if (typeof credential !== "string" || !credential) {
      return res.status(400).json({ error: "Missing Google credential" });
    }

    if (!GOOGLE_CLIENT_ID) {
      return res
        .status(500)
        .json({ error: "Server GOOGLE_CLIENT_ID is missing in server/.env" });
    }

    const ticket = await oauthClient.verifyIdToken({
      idToken: credential,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload?.sub) {
      return res.status(401).json({ error: "Invalid Google account payload" });
    }

    const user = {
      id: String(payload.sub),
      name: String(payload.name || "AskSkull User").slice(0, 80),
      email: String(payload.email || "").slice(0, 120),
      picture: String(payload.picture || "").slice(0, 500),
    };

    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ user, token });
  } catch (err) {
    console.error("Google Auth Error:", err.message);
    if (err.message?.includes("Token used too early")) {
      return res.status(401).json({
        error: "PC clock is out of sync. Sync Windows Date & Time and retry.",
      });
    }
    if (err.message?.includes("Wrong recipient")) {
      return res.status(401).json({
        error: "Client ID mismatch between client/.env and server/.env.",
      });
    }
    res.status(401).json({ error: "Invalid Google token" });
  }
});

// GET saved chats for authenticated user
router.get("/chats", async (req, res) => {
  try {
    const auth = resolveAuthenticatedUser(req);
    if (auth.tokenInvalid) {
      return res
        .status(401)
        .json({ error: "Session expired. Please sign in again." });
    }
    if (!auth.isAuthenticated) {
      return res.json([]);
    }

    const chats = await Chat.find({ userId: auth.userId })
      .sort({ updatedAt: -1 })
      .limit(50);
    res.json(chats);
  } catch {
    res.status(500).json({ error: "Failed to fetch chats" });
  }
});

// POST a message & get AskSkull's Gemini reply
router.post("/chat", async (req, res) => {
  try {
    const auth = resolveAuthenticatedUser(req);
    if (auth.tokenInvalid) {
      return res
        .status(401)
        .json({ error: "Session expired. Please sign in again." });
    }

    const { chatId, messages } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 40) {
      return res.status(400).json({ error: "Invalid message history" });
    }

    const sanitizedMessages = messages.map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      text: String(msg.text || "").slice(0, 8000),
    }));

    if (!sanitizedMessages[sanitizedMessages.length - 1].text.trim()) {
      return res.status(400).json({ error: "Message cannot be empty" });
    }

    const systemInstruction =
      "You are AskSkull, a sharp, helpful, and friendly AI assistant. Always organize your responses neatly using clean Markdown structure: use clear section headings (###), concise bullet points with bold lead-ins, Markdown tables for comparisons, and properly labeled fenced code blocks (```language) for code. Keep paragraphs short and easy to scan.";

    const contents = sanitizedMessages.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.text }],
    }));

    const response = await generateWithFallback(contents, systemInstruction);
    const reply = response.text;
    const fullMessages = [...sanitizedMessages, { role: "model", text: reply }];

    let savedChat = null;
    if (auth.isAuthenticated) {
      if (chatId && mongoose.Types.ObjectId.isValid(chatId)) {
        savedChat = await Chat.findOneAndUpdate(
          { _id: chatId, userId: auth.userId },
          { messages: fullMessages },
          { returnDocument: "after" }
        );
      } else {
        const firstPrompt = sanitizedMessages[0]?.text || "New Conversation";
        const title =
          firstPrompt.length > 35
            ? firstPrompt.slice(0, 35) + "..."
            : firstPrompt;

        savedChat = await Chat.create({
          userId: auth.userId,
          title,
          messages: fullMessages,
        });
      }
    }

    res.json({ reply, chat: savedChat });
  } catch (err) {
    console.error("AskSkull API Error:", err);
    res.status(500).json({ error: "AskSkull failed to generate a response." });
  }
});

// DELETE a chat (strictly scoped to verified owner)
router.delete("/chats/:id", async (req, res) => {
  try {
    const auth = resolveAuthenticatedUser(req);
    if (auth.tokenInvalid || !auth.isAuthenticated) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid chat ID" });
    }

    const deleted = await Chat.findOneAndDelete({
      _id: req.params.id,
      userId: auth.userId,
    });

    if (!deleted) {
      return res.status(404).json({ error: "Chat not found" });
    }
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: "Failed to delete chat" });
  }
});

module.exports = router;