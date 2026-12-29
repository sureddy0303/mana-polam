import React, { useState } from "react";
import { MessageSquarePlus, MessageCircle, Plus, X } from "lucide-react";

const ago = (t) => {
  const m = Math.max(1, Math.round((Date.now() - t) / 60000));
  return m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} hours ago` : `${Math.round(m / 1440)} days ago`;
};

export default function CommunityPage({ farmer, questions, setQuestions, notify }) {
  const [tab, setTab] = useState("Questions");
  const [ask, setAsk] = useState(false);
  const [text, setText] = useState("");
  const [reply, setReply] = useState({});
  const mine = tab === "Posts" ? questions.filter((q) => q.author === (farmer.name || "Farmer")) : questions;

  const post = () => {
    if (text.trim().length < 8) return notify("Please write your question (at least 8 characters).");
    setQuestions((o) => [{ id: Date.now(), author: farmer.name || "Farmer", at: Date.now(), text: text.trim(), answers: [] }, ...o]);
    setText(""); setAsk(false); setTab("Questions"); notify("Question posted on this device");
  };
  const answer = (id) => {
    const t = (reply[id] || "").trim(); if (!t) return;
    setQuestions((o) => o.map((q) => (q.id === id ? { ...q, answers: [...q.answers, { by: farmer.name || "Farmer", text: t, at: Date.now() }] } : q)));
    setReply({ ...reply, [id]: "" });
  };

  return (
    <>
      <div className="mx-page-head">
        <div><h1>Expert Support & Community</h1><p>Ask questions, share what works, learn together.</p></div>
        <button className="mx-btn" onClick={() => setAsk(true)}><MessageSquarePlus /> Ask Question</button>
      </div>
      <div className="mx-tabs">
        {["Questions", "Posts", "Expert Support"].map((t) => <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      {tab === "Expert Support" ? (
        <div className="mx-card">
          <h2>Talk to an expert</h2>
          <p style={{ color: "var(--ink-2)" }}>Live expert chat needs the backend. Until then, reach the official advisory services:</p>
          <div className="mx-rows">
            <div className="mx-row"><span className="mx-row-ic">📞</span><span className="mx-row-main"><b>Kisan Call Centre</b><small>Toll-free 1800-180-1551 (verify on kisancallcentre.in)</small></span></div>
            <div className="mx-row"><span className="mx-row-ic">🏛️</span><span className="mx-row-main"><b>Krishi Vigyan Kendra (KVK)</b><small>Your district KVK gives crop-specific advice</small></span></div>
            <div className="mx-row"><span className="mx-row-ic">✉️</span><span className="mx-row-main"><b>Mana Polam support</b><small>support@manapolam.in · +91 98765 43210</small></span></div>
          </div>
        </div>
      ) : (
        <>
          {mine.length === 0 && <div className="mx-card"><p className="mx-empty">{tab === "Posts" ? "You have not posted anything yet." : "No questions yet. Be the first to ask!"}</p></div>}
          {mine.map((q) => (
            <article className="mx-card mx-q" key={q.id}>
              <header>
                <span className="mx-avatar sm">{(q.author || "F")[0].toUpperCase()}</span>
                <span><b>{q.author}</b><small>{ago(q.at)}{q.sample && <span className="mx-sample">Sample</span>}</small></span>
              </header>
              <p>{q.text}</p>
              {q.answers.map((a, i) => <div className="mx-ans" key={i}><b>{a.by}</b> {a.text}</div>)}
              <footer>
                <span><MessageCircle size={15} /> {q.answers.length} answer{q.answers.length === 1 ? "" : "s"}</span>
                <span className="mx-reply">
                  <input placeholder="Write an answer…" value={reply[q.id] || ""} onChange={(e) => setReply({ ...reply, [q.id]: e.target.value })} onKeyDown={(e) => e.key === "Enter" && answer(q.id)} />
                  <button className="mx-btn sm" onClick={() => answer(q.id)}>Reply</button>
                </span>
              </footer>
            </article>
          ))}
        </>
      )}

      {ask && (
        <div className="mp-modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setAsk(false)}>
          <section className="mp-modal" role="dialog" aria-modal="true">
            <button className="mp-modal-close" onClick={() => setAsk(false)} aria-label="Close"><X /></button>
            <h2>Ask a Question</h2>
            <label className="mp-field"><span>Your question</span>
              <textarea rows="4" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. How do I control whiteflies in my chilli crop? Any natural solutions?" /></label>
            <button className="mx-btn block" onClick={post}><Plus /> Post Question</button>
          </section>
        </div>
      )}
    </>
  );
}
