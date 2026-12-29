import React from "react";
import {
  ArrowRight,
  CloudSun,
  Tractor,
  TrendingUp,
  MessagesSquare,
} from "lucide-react";

const tiles = [
  ["Farm Management", Tractor],
  ["Weather Updates", CloudSun],
  ["Mandi Prices", TrendingUp],
  ["Expert Support", MessagesSquare],
];

export default function WelcomeScreen({ setScreen, Footer }) {
  return (
    <div className="mx-welcome">
      <nav className="mx-welcome-nav">
        <span className="mx-top-brand">
          <img src="/images/ui/logo.svg" alt="" width="30" height="30" />
          <b>Mana Polam</b>
        </span>
        <span className="mx-welcome-links">
          <a href="#top">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <button className="mx-btn ghost sm" onClick={() => setScreen("login")}>
            Login
          </button>
          <button className="mx-btn dark sm" onClick={() => setScreen("language")}>
            Register
          </button>
        </span>
      </nav>

      <section className="mx-hero" id="top">
        <div className="mx-hero-copy">
          <h1>
            <span className="mx-hero-leaf">🌱</span> SMART FARMING,
            <br />
            BETTER FUTURE
          </h1>
          <p id="about">
            Grow better. Live greener.
            <br />
            Manage your farms, crops, weather, markets and more — all in one
            place.
          </p>
          <button className="mx-btn" onClick={() => setScreen("language")}>
            Get Started <ArrowRight size={18} />
          </button>
          <p className="mx-hero-te">మీ పొలం · మీ భవిష్యత్తు</p>
        </div>
      </section>

      <section className="mx-tiles" id="features">
        {tiles.map(([label, Icon]) => (
          <div key={label}>
            <span>
              <Icon size={26} />
            </span>
            <b>{label}</b>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}
