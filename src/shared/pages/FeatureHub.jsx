import React from "react";
import { features } from "../../data/manaPolamData.js";
import { canOpen } from "../../levels/levelConfig.js";

export default function FeatureHub({ go, level = "beginner" }) {
  const visible = features.filter(([, , , id]) => canOpen(level, id));
  return (
    <section className="mp-card mp-content-card">
      <h1>All Farm Features</h1>
      <p>Tools available in your {level} workspace.</p>
      <section className="mp-feature-grid">
        {visible.map(([name, te, emoji, id]) => (
          <button key={id} onClick={() => go(id)}>
            <span className="mp-feature-emoji">{emoji}</span>
            <b>{name}</b>
            <small>{te}</small>
          </button>
        ))}
      </section>
    </section>
  );
}
