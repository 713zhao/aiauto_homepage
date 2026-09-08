import { Hono } from "hono";
import { cors } from "hono/cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

type Bindings = {
  GEMINI_API_KEY: string;
  TELEGRAM_BOT_TOKEN?: string;
  KNOWLEDGE_KV: KVNamespace;
};

const app = new Hono<{ Bindings: Bindings }>();

app.use("/*", cors());

// Helper to get dynamic knowledge base from KV
async function getDynamicSystemPrompt(kv: KVNamespace) {
  let knowledgeStr = "";
  try {
    const knowledgeData = await kv.get("knowledge", "json") as Array<{question: string, answer: string}>;
    if (knowledgeData) {
      knowledgeStr = knowledgeData.map((item) => `Q: ${item.question}\nA: ${item.answer}`).join("\n\n");
    }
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

// Admin Endpoints
app.get("/api/admin/knowledge", async (c) => {
  const knowledge = await c.env.KNOWLEDGE_KV.get("knowledge", "json") || [];
  const pending = await c.env.KNOWLEDGE_KV.get("pending_knowledge", "json") || [];
  return c.json({ knowledge, pending });
});

app.post("/api/admin/suggest_knowledge", async (c) => {
  const body = await c.req.json();
  const { question, answer } = body;
  
  let pending: any[] = await c.env.KNOWLEDGE_KV.get("pending_knowledge", "json") || [];
  pending.push({ question, answer, id: Date.now() });
  await c.env.KNOWLEDGE_KV.put("pending_knowledge", JSON.stringify(pending));
  
  return c.json({ success: true, message: "Added to pending approval" });
});

app.post("/api/admin/approve_knowledge", async (c) => {
  const { id } = await c.req.json();
  
  let pending: any[] = await c.env.KNOWLEDGE_KV.get("pending_knowledge", "json") || [];
  const itemToApprove = pending.find((item: any) => item.id === id);
  
  if (itemToApprove) {
    pending = pending.filter((item: any) => item.id !== id);
    await c.env.KNOWLEDGE_KV.put("pending_knowledge", JSON.stringify(pending));
    
    let knowledge: any[] = await c.env.KNOWLEDGE_KV.get("knowledge", "json") || [];
    knowledge.push({ question: itemToApprove.question, answer: itemToApprove.answer });
    await c.env.KNOWLEDGE_KV.put("knowledge", JSON.stringify(knowledge));
    
    return c.json({ success: true, message: "Knowledge approved and active." });
  } else {
    return c.json({ error: "Item not found" }, 404);
  }
});

// Helper functions for Telegram
async function sendMessageToUser(env: Bindings, userId: string, text: string) {
  if (env.TELEGRAM_BOT_TOKEN && userId) {
    try {
      await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: userId, text: text })
      });
    } catch (e: any) {
      console.error("Failed to send Telegram message", e.message);
    }
  }
}

async function alertHumanAgent(userId: string, lastMessage: string) {
  console.log(`[ALERT HUMAN]: User ${userId} needs help! Last message: "${lastMessage}"`);
}

// Webhook for Telegram/WhatsApp
app.post("/webhook", async (c) => {
  const { senderId, message } = await c.req.json();

  if (!senderId || !message) {
    return c.text("Invalid payload", 400);
  }

  try {
    const genAI = new GoogleGenerativeAI(c.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: await getDynamicSystemPrompt(c.env.KNOWLEDGE_KV)
    });

    // In a stateless Worker, we can't store conversations in memory safely.
    // Ideally we store conversation history in KV or D1. 
    // For simplicity, we just process the single message here, but you'd expand this.
    const result = await model.generateContent(message);
    const aiReply = result.response.text();

    if (aiReply.includes("HANDOFF_TO_HUMAN")) {
      await sendMessageToUser(c.env, senderId, "I'm connecting you to a human agent. Please wait a moment.");
      await alertHumanAgent(senderId, message);
      return c.text("Handoff initiated", 200);
    }

    await sendMessageToUser(c.env, senderId, aiReply);
    
    // Log daily interaction
    let logs: any[] = await c.env.KNOWLEDGE_KV.get("daily_logs", "json") || [];
    logs.push({ senderId, message, timestamp: new Date().toISOString() });
    await c.env.KNOWLEDGE_KV.put("daily_logs", JSON.stringify(logs));

    return c.text("Message processed", 200);
  } catch (error) {
    console.error("LLM Error:", error);
    await sendMessageToUser(c.env, senderId, "I'm currently experiencing technical difficulties. Let me connect you directly to a human agent.");
    return c.text("Internal Server Error - Fallback Triggered", 500);
  }
});

// Chat Widget Endpoint
app.post("/api/chat", async (c) => {
  const { message } = await c.req.json();
  
  try {
    const genAI = new GoogleGenerativeAI(c.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: await getDynamicSystemPrompt(c.env.KNOWLEDGE_KV)
    });
    
    const result = await model.generateContent(message);
    const aiReply = result.response.text();

    return c.json({ reply: aiReply.replace("HANDOFF_TO_HUMAN", "I will get a human to help you right away!") });
  } catch (error) {
    return c.json({ reply: "Our systems are currently busy. Please contact us via WhatsApp or Telegram." }, 500);
  }
});

export default {
  fetch: app.fetch,
  
  // Cloudflare Scheduled Event replacing node-cron
  async scheduled(event: ScheduledEvent, env: Bindings, ctx: ExecutionContext) {
    console.log("Generating daily summary...");
    const logs: any[] = await env.KNOWLEDGE_KV.get("daily_logs", "json") || [];
    const summary = "Daily Summary:\nTotal interactions: " + logs.length;
    
    console.log("[TO ADMIN]: " + summary);
    // Here you would send 'summary' to your admin Telegram
    
    // Clear logs for the next day
    await env.KNOWLEDGE_KV.put("daily_logs", "[]");
  }
};
