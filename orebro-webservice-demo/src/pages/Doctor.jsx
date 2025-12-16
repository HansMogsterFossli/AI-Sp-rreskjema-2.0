import React, { useEffect, useMemo, useState } from "react";
import { getJSON, postJSON } from "../api.js";

function flagLine(label, on) {
  return (
    <div className="kv">
      <div>{label}</div>
      <div>{on ? "✅" : "—"}</div>
    </div>
  );
}

export default function Doctor() {
  const [list, setList] = useState([]);
  const [selected, setSelected] = useState(null);
  const [err, setErr] = useState(null);

  async function refresh() {
    try {
      setErr(null);
      const data = await getJSON("/api/list");
      setList(Array.isArray(data) ? data : []);
      if (selected) {
        const updated = (Array.isArray(data) ? data : []).find(x => x.id === selected.id);
        setSelected(updated || null);
      }
    } catch (e) {
      setErr("Klarte ikke hente list (server?).");
    }
  }

  useEffect(() => { refresh(); }, []);

  const detail = selected;

  return (
    <div className="grid">
      <div className="card">
        <div className="h1">Veileder/lege-demo</div>
        <div className="small">
          Her ser du alle innsendte chats (lagret i RAM på serveren). Resettes ved restart.
        </div>

        <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="btn" onClick={refresh}>Oppdater</button>
          <button className="btn" onClick={async () => { await postJSON("/api/clear", {}); setSelected(null); refresh(); }}>
            Tøm demo
          </button>
        </div>

        {err && <div className="small" style={{ marginTop: 10 }}>{err}</div>}

        <div className="list">
          {list.length === 0 ? (
            <div className="small">Ingen innsendinger enda.</div>
          ) : (
            list.map((s) => (
              <div key={s.id} className="item" onClick={() => setSelected(s)}>
                <div style={{ display:"flex", justifyContent:"space-between", gap:10, flexWrap:"wrap" }}>
                  <div><b>{s.id}</b></div>
                  <div className="small">{new Date(s.createdAt).toLocaleString()}</div>
                </div>
                <div className="small" style={{ marginTop: 6 }}>
                  Total: <b>{s.totalScore}</b>/100 — {s.interpretation?.riskText}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="card" style={{ height: "fit-content" }}>
        <div className="h1">Detaljer</div>
        {!detail ? (
          <div className="small">Klikk en innsending i lista for å se detaljer.</div>
        ) : (
          <div>
            <div className="small">ID: <b>{detail.id}</b></div>
            <div className="small">Tid: {new Date(detail.createdAt).toLocaleString()}</div>

            <hr />

            <div className="badge">Total score: <b style={{ marginLeft: 6 }}>{detail.totalScore}</b> / 100</div>
            <div className="small" style={{ marginTop: 8 }}>{detail.interpretation?.hint}</div>

            <hr />

            <div className="h1" style={{ fontSize: 16, marginBottom: 6 }}>Profiler (demo)</div>
            {flagLine("Høy smerte (Q2 ≥ 7)", detail.interpretation?.flags?.painHigh)}
            {flagLine("Funksjon/søvn-problem (Q3/Q4 reverse ≥ 7)", detail.interpretation?.flags?.functionHigh)}
            {flagLine("Psykososialt (stress/mood ≥ 7)", detail.interpretation?.flags?.psychosocialHigh)}
            {flagLine("Unngåelse/fare-signal (Q9/Q10 ≥ 7)", detail.interpretation?.flags?.fearAvoidanceHigh)}
            {flagLine("Arbeid-bekymring (Q8 reverse ≥ 7)", detail.interpretation?.flags?.workConcernHigh)}

            <hr />

            <details>
              <summary style={{ cursor: "pointer" }}>Råsvar</summary>
              <pre style={{ whiteSpace: "pre-wrap" }}>{JSON.stringify(detail.rawAnswers, null, 2)}</pre>
            </details>

            <details>
              <summary style={{ cursor: "pointer" }}>Score per item</summary>
              <pre style={{ whiteSpace: "pre-wrap" }}>{JSON.stringify(detail.scored, null, 2)}</pre>
            </details>
          </div>
        )}
      </div>
    </div>
  );
}
