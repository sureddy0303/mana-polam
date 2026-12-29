import React from "react";
import { footerFeatures } from "../levels/levelConfig.js";

/* Bottom banner: feature strip + tagline. Only shows shortcuts the
   current level can open. */
export default function Footer({ screen, go, level }) {
  const features = footerFeatures(level || "beginner");
  return (
    <footer className="mx-footer">
      <div className="mx-footer-strip">
        <div className="mx-footer-brand">
          <img src="/images/ui/logo.svg" alt="" width="34" height="34" />
          <span>
            <b>Mana Polam</b>
            <small>Smart Farming, Better Future</small>
          </span>
        </div>
        <nav className="mx-footer-feats" aria-label="Quick links">
          {features.map(({ title, sub, icon: Icon, page }) => (
            <button key={title} onClick={() => go?.(page)}>
              <Icon size={21} />
              <b>{title}</b>
              <small>{sub}</small>
            </button>
          ))}
        </nav>
        <p className="mx-footer-tag">
          Healthy Farms
          <br />
          Happy Farmers
        </p>
      </div>
      <div className="mx-footer-legal">
        <span>© 2026 Mana Polam · support@manapolam.in · +91 98765 43210</span>
        <span>Privacy Policy · Terms &amp; Conditions · Disclaimer</span>
      </div>
    </footer>
  );
}
