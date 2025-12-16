import React, { useMemo, useRef, useState } from "react";
import { postJSON } from "../api.js";

function Bubble({ who, children }) {
  return (
    <div className={`row ${who}`}>
      <div className="bubble">{children}</div>
    </div>
  );
}

function clampInt(value, min, max) {
  const n = Number.parseInt(value, 10);
  if (Number.isNaN(n)) return "";
  return String(Math.min(max, Math.max(min, n)));
}

export default function ChatUI({ questions, onComplete }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [draft, setDraft] = useState("");
  const [botTyping, setBotTyping] = useState(false);
  const [ackMsg, setAckMsg] = useState(null);

  const listRef = useRef(null);

  const current = questions[step];
  const isDone = step >= questions.length;

  const messages = useMemo(() => {
    const msgs = [{ who: "bot", text: "Hei! Dette er en enkel demo. Jeg stiller noen spørsmål." }];
    for (let i = 0; i < questions.length; i++) {
      if (i > step) break;
      const q = questions[i];
      msgs.push({ who: "bot", text: q.label });
      if (answers[q.id] !== undefined) msgs.push({ who: "user", text: String(answers[q.id]) });
    }
    if (isDone) msgs.push({ who: "bot", text: "Takk! Ferdig. Oppsummeringen er sendt til veileder-siden." });
    return msgs;
  }, [answers, isDone, questions, step]);

  async function submit(value) {
    const q = questions[step];
    const nextAnswers = { ...answers, [q.id]: value };
    setAnswers(nextAnswers);
    setDraft("");
    setAckMsg(null);

    const nextStep = step + 1;
    if (nextStep >= questions.length) {
      await onComplete(nextAnswers);
      setStep(nextStep);
      return;
    }

    // AI ack via backend (optional)
    setBotTyping(true);
    const nextLabel = questions[nextStep]?.label ?? "neste spørsmål";
    try {
      const out = await postJSON("/api/ack", { userAnswer: value, nextQuestionLabel: nextLabel });
      setAckMsg(out?.text || "Notert.");
    } catch {
      setAckMsg("Notert.");
    }
    setBotTyping(false);

    setStep(nextStep);
    setTimeout(() => {
      const el = listRef.current;
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }, 50);
  }

  const canSend = (() => {
    if (!current) return false;
    if (current.type === "text") return draft.trim().length > 0;
    if (current.type === "select_scored") return draft !== "";
    if (current.type === "scale") return draft !== "" && Number.isFinite(Number(draft));
    return false;
  })();

  return (
    <div className="card">
      <div ref={listRef} style={{ maxHeight: 520, overflow: "auto", paddingRight: 8 }}>
        <div className="chat">
          {messages.map((m, idx) => (
            <Bubble key={idx} who={m.who}>{m.text}</Bubble>
          ))}
          {ackMsg && <Bubble who="bot">{ackMsg}</Bubble>}
          {botTyping && <Bubble who="bot">...</Bubble>}
        </div>
      </div>

      {!isDone && current && (
        <div className="inputBar">
          {current.type === "text" && (
            <input className="input" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Skriv her…" />
          )}

          {current.type === "select_scored" && (
            <select className="input" value={draft} onChange={(e) => setDraft(e.target.value)}>
              <option value="">Velg…</option>
              {current.options.map((o) => (
                <option key={o.label} value={o.label}>{o.label}</option>
              ))}
            </select>
          )}

          {current.type === "scale" && (
            <input
              className="input"
              inputMode="numeric"
              value={draft}
              onChange={(e) => setDraft(clampInt(e.target.value, current.min, current.max))}
              placeholder={`${current.min}–${current.max}`}
            />
          )}

          <button className="btn" disabled={!canSend || botTyping} onClick={() => {
            if (current.type === "scale") submit(Number(draft));
            else submit(draft.trim());
          }}>
            Send
          </button>
        </div>
      )}
    </div>
  );
}
