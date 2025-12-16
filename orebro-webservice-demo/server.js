import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: "1mb" }));

// ===== DEMO STORAGE (RAM) =====
// Resettes hvis service restartes.
const submissions = []; // { id, createdAt, rawAnswers, scored, totalScore, interpretation }

function uid() {
  return Math.random().toString(16).slice(2) + "-" + Date.now().toString(16);
}

// ===== AI ACK ENDPOINT =====
// For demo: expects { userAnswer: string|number, nextQuestionLabel: string }
app.post("/api/ack", async (req, res) => {
  const apiKey = process.env.CHATAI_API_KEY;
  const baseUrl = process.env.CHATAI_BASE_URL || "https://api.openai.com/v1/chat/completions";
  const model = process.env.CHATAI_MODEL || "gpt-4.1-mini";

  if (!apiKey) {
    return res.json({ text: "Notert." });
  }

  const { userAnswer, nextQuestionLabel } = req.body || {};
  try {
    const messages = [
      { role: "system", content: "Du er en kort og nøytral helsetekst-assistent i en demo. Svar maks 1 setning. Ikke gi medisinsk råd. Ingen diagnose." },
      { role: "user", content: `Bruker svarte: "${String(userAnswer)}". Skriv en kort bekreftelse (maks 1 setning) før neste spørsmål: "${String(nextQuestionLabel)}".` }
    ];

    const resp = await fetch(baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({ model, messages, temperature: 0.4 })
    });

    if (!resp.ok) {
      return res.json({ text: "Notert." });
    }
    const data = await resp.json();
    const txt = data?.choices?.[0]?.message?.content?.trim() || "Notert.";
    res.json({ text: txt });
  } catch (e) {
    res.json({ text: "Notert." });
  }
});

// ===== SUBMISSION API =====
app.post("/api/submit", (req, res) => {
  const body = req.body || {};
  const record = {
    id: uid(),
    createdAt: new Date().toISOString(),
    ...body
  };
  submissions.unshift(record); // newest first
  res.json({ ok: true, id: record.id });
});

app.get("/api/list", (req, res) => {
  res.json(submissions);
});

app.get("/api/get/:id", (req, res) => {
  const found = submissions.find(s => s.id === req.params.id);
  if (!found) return res.status(404).json({ error: "Not found" });
  res.json(found);
});

app.post("/api/clear", (_req, res) => {
  submissions.length = 0;
  res.json({ ok: true });
});

// ===== Serve frontend build (dist) =====
app.use(express.static(path.join(__dirname, "dist")));

// SPA fallback (for React Router)
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Web service listening on :${port}`);
});
