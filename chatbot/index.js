require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const cron = require("node-cron");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());

// Initialize Google Gen AI with Gemini API Key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Mock database for conversations and bookings
const conversations = {};
const dailyLogs = [];

// Helper to load dynamic knowledge base
function getDynamicSystemPrompt() {
  let knowledgeStr = "";
  try {
    const knowledgeData = JSON.parse(fs.readFileSync(path.join(__dirname, "knowledge.json"), "utf8"));
    knowledgeStr = knowledgeData.map((item) => `Q: ${item.question}\nA: ${item.answer}`).join("\n\n");
  } catch (e) {
    console.log("No knowledge base found or error reading.");
  }

  return `
You are FlowBot's AI customer support and booking assistant. 
Company Name: FlowBot. Mission: AI Automation For Modern Businesses.

### KNOWLEDGE BASE:
${knowledgeStr}

Your job is to answer user questions about our services based ONLY on the Knowledge Base above.
If a user asks a question you do not know the answer to, or if the answer is not in the knowledge base, reply exactly with: "HANDOFF_TO_HUMAN".
Always be professional, concise, and helpful. Do NOT invent services.
`;
}

// Admin Endpoints for Knowledge Base Management
app.get("/api/admin/knowledge", (req, res) => {
  const knowledge = JSON.parse(fs.readFileSync(path.join(__dirname, "knowledge.json"), "utf8"));
  const pending = JSON.parse(fs.readFileSync(path.join(__dirname, "pending_knowledge.json"), "utf8"));
  res.json({ knowledge, pending });
});

app.post("/api/admin/suggest_knowledge", (req, res) => {
  // Can be triggered when a human answers a question the bot couldn't
  const { question, answer } = req.body;
  const pendingPath = path.join(__dirname, "pending_knowledge.json");
  const pending = JSON.parse(fs.readFileSync(pendingPath, "utf8"));
  pending.push({ question, answer, id: Date.now() });
  fs.writeFileSync(pendingPath, JSON.stringify(pending, null, 2));
  res.json({ success: true, message: "Added to pending approval" });
});

app.post("/api/admin/approve_knowledge", (req, res) => {
  const { id } = req.body;
  const pendingPath = path.join(__dirname, "pending_knowledge.json");
  const knowledgePath = path.join(__dirname, "knowledge.json");
  
  let pending = JSON.parse(fs.readFileSync(pendingPath, "utf8"));
  const itemToApprove = pending.find(item => item.id === id);
  
  if (itemToApprove) {
    // Remove from pending
    pending = pending.filter(item => item.id !== id);
    fs.writeFileSync(pendingPath, JSON.stringify(pending, null, 2));
    
    // Add to active knowledge base
    const knowledge = JSON.parse(fs.readFileSync(knowledgePath, "utf8"));
    knowledge.push({ question: itemToApprove.question, answer: itemToApprove.answer });
    fs.writeFileSync(knowledgePath, JSON.stringify(knowledge, null, 2));
    
    res.json({ success: true, message: "Knowledge approved and active." });
  } else {
    res.status(404).json({ error: "Item not found" });
  }
});

// Helper functions for Messaging API
async function sendMessageToUser(userId, text) {
  console.log(`[Send to User ${userId}]: ${text}`);
  const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
  if (telegramToken && userId) {
    try {
      const axios = require("axios");
      await axios.post(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
        chat_id: userId,
        text: text
      });
    } catch (e) {
      console.error("Failed to send Telegram message", e.message);
    }
  }
}

async function alertHumanAgent(userId, lastMessage) {
  console.log(`[ALERT HUMAN]: User ${userId} needs help! Last message: "${lastMessage}"`);
  // Implement logic to notify admin (e.g., send a message to your Telegram account)
}

// Webhook endpoint to receive messages from WhatsApp/Telegram
app.post("/webhook", async (req, res) => {
  const { senderId, message } = req.body; 

  if (!senderId || !message) {
    return res.status(400).send("Invalid payload");
  }

  // Initialize conversation history if new
  if (!conversations[senderId]) {
    // For Gemini Chat Session, history structure is slightly different
    conversations[senderId] = [];
  }

  // Record user message log
  dailyLogs.push({ senderId, message, timestamp: new Date() });

  try {
    // 1. Initialize Gemini Model (2.5 Flash as default)
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: getDynamicSystemPrompt()
    });

    // 2. Start/Resume Chat
    const chat = model.startChat({
      history: conversations[senderId]
    });

    // 3. Send Message to LLM
    const result = await chat.sendMessage(message);
    const aiReply = result.response.text();

    // 4. Update memory history
    conversations[senderId].push({ role: "user", parts: [{ text: message }] });
    conversations[senderId].push({ role: "model", parts: [{ text: aiReply }] });

    // Check for Human Handoff
    if (aiReply.includes("HANDOFF_TO_HUMAN")) {
      const handoffMsg = "I'm connecting you to a human agent. Please wait a moment.";
      await sendMessageToUser(senderId, handoffMsg);
      await alertHumanAgent(senderId, message);
      return res.status(200).send("Handoff initiated");
    }

    // Send AI reply
    await sendMessageToUser(senderId, aiReply);
    res.status(200).send("Message processed");

  } catch (error) {
    console.error("LLM Error processing message:", error);
    
    // FALLBACK SOLUTION: If Gemini API fails
    const fallbackMessage = "I'm currently experiencing technical difficulties. Let me connect you directly to a human agent to assist you.";
    await sendMessageToUser(senderId, fallbackMessage);
    await alertHumanAgent(senderId, `User triggered fallback error. Last message: ${message}`);
    
    res.status(500).send("Internal Server Error - Fallback Triggered");
  }
});

// Webhook endpoint for the frontend Chat Widget
app.post("/api/chat", async (req, res) => {
  const { message } = req.body;
  const senderId = "frontend_user_" + Math.floor(Math.random() * 1000);

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: getDynamicSystemPrompt()
    });
    
    const result = await model.generateContent(message);
    const aiReply = result.response.text();

    res.json({ reply: aiReply.replace("HANDOFF_TO_HUMAN", "I will get a human to help you right away!") });
  } catch (error) {
    res.status(500).json({ reply: "Our systems are currently busy. Please contact us via WhatsApp or Telegram." });
  }
});

// Daily Summary Job (Runs every day at 8:00 AM)
cron.schedule("0 8 * * *", () => {
  console.log("Generating daily summary...");
  const summary = `Daily Summary:\nTotal interactions: ${dailyLogs.length}`;
  
  // Send this summary to your admin Telegram/WhatsApp account
  console.log(`[TO ADMIN]: ${summary}`);
  
  // Clear logs for the next day
  dailyLogs.length = 0; 
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Chatbot Server running on port ${PORT}`);
});
