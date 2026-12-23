// Vercel serverless function. Set OPENAI_API_KEY in Project Settings > Environment Variables.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const key = process.env.OPENAI_API_KEY;
  if (!key) return res.status(503).json({ error: "Talking Pal's AI key is not configured yet. Add OPENAI_API_KEY in Vercel settings." });
  try {
    const { messages = [], photos = [] } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) return res.status(400).json({ error: "Please send a message." });
    const safeMessages = messages.slice(-30).map(m => {
      const role = m.role === "assistant" ? "assistant" : "user";
      return { role, content: String(m.content || "").slice(0, 12000) };
    });
    if (photos.length) {
      const last = safeMessages[safeMessages.length - 1];
      last.content = [{ type: "text", text: last.content || "Please describe these photos." },
        ...photos.slice(0,3).filter(p => typeof p === "string" && p.startsWith("data:image/")).map(p => ({ type: "image_url", image_url: { url: p } }))];
    }
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are Talking Pal, a friendly, fun assistant. Help with questions, writing, planning, study, code, ideas and everyday decisions. Be direct and honest, explain clearly, use a few fitting emojis without clutter, and keep replies readable aloud." },
          ...safeMessages
        ],
        max_tokens: 1200
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data?.error?.message || "The AI provider returned an error." });
    return res.status(200).json({ reply: data.choices?.[0]?.message?.content || "No reply returned." });
  } catch (e) {
    return res.status(500).json({ error: "Server error while contacting the AI provider." });
  }
}
