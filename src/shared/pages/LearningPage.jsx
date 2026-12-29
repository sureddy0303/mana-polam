import React from "react";
import {
  ChevronRight,
} from "lucide-react";

export default function LearningPage({ go }) {
  return (
    <section className="mp-card mp-content-card">
      <h1>Learning Centre</h1>
      {[
        "Farm planning basics",
        "Soil testing basics",
        "Water management",
        "Pest scouting",
        "Harvest and storage",
        "Selling and record keeping",
      ].map((x, i) => (
        <div className="mp-record-row">
          <b>
            {["📘", "🧪", "💧", "🐞", "🌾", "💹"][i]} {x}
          </b>
          <button onClick={() => go("journey")}>
            Open <ChevronRight />
          </button>
        </div>
      ))}
    </section>
  );
}
