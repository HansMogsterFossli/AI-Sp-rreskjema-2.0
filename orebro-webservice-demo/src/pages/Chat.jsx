import React, { useState } from "react";
import ChatUI from "../components/ChatUI.jsx";
import { QUESTIONS } from "../questions.js";
import { scoreAnswers, interpretProfile } from "../scoring.js";
import { postJSON } from "../api.js";

export default function Chat() {
  const [lastId, setLastId] = useState(null);

  return (
    <div className="grid">
      <div>
        <div className="card" style={{ marginBottom: 12 }}>
          <div className="h1">Pasient-demo</div>
          <div className="small">
            Spørsmålene matcher kortversjonen av Ørebro (10 items) + ett åpent startspørsmål.
            Når du er ferdig, sendes oppsummeringen til serveren.
          </div>
          {lastId && (
            <div className="small" style={{ marginTop: 10 }}>
              ✅ Sendt inn (id): <b>{lastId}</b>
            </div>
          )}
        </div>

        <ChatUI
          questions={QUESTIONS}
          onComplete={async (rawAnswers) => {
            const scoredPack = scoreAnswers(rawAnswers);
            const interp = interpretProfile(rawAnswers, scoredPack);

            const submission = {
              rawAnswers,
              scored: scoredPack.scored,
              totalScore: scoredPack.total,
              interpretation: interp
            };

            const out = await postJSON("/api/submit", submission);
            setLastId(out?.id || null);
          }}
        />
      </div>

      <div className="card" style={{ height: "fit-content" }}>
        <div className="h1">Render-oppsett</div>
        <div className="small">
          Bruk <b>Web Service</b> i Render.
          <hr/>
          <div className="badge">CHATAI_API_KEY (valgfritt)</div>{" "}
          <div className="badge">CHATAI_BASE_URL (valgfritt)</div>{" "}
          <div className="badge">CHATAI_MODEL (valgfritt)</div>
          <hr/>
          Uten nøkkel svarer boten bare “Notert.” mellom spørsmålene.
        </div>
      </div>
    </div>
  );
}
