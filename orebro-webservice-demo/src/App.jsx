import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Chat from "./pages/Chat.jsx";
import Doctor from "./pages/Doctor.jsx";

export default function App() {
  return (
    <div className="container">
      <div className="nav">
        <Link className="pill" to="/">🗨️ Pasient-demo</Link>
        <Link className="pill" to="/doctor">🩺 Veileder/lege-demo</Link>
      </div>

      <Routes>
        <Route path="/" element={<Chat />} />
        <Route path="/doctor" element={<Doctor />} />
      </Routes>

      <div className="small" style={{ marginTop: 16 }}>
        Web Service demo: lagrer submissions i <b>RAM</b> på serveren (resett ved restart).
      </div>
    </div>
  );
}
