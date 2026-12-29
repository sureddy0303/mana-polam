import React, { useState } from "react";
import { Bell, Menu, Search, ArrowLeft } from "lucide-react";
import { levelItems, getLevel } from "../levels/levelConfig.js";

const initial = (name) => (name || "F").trim().charAt(0).toUpperCase();

/* Used in two places:
   - inside the app (screen === "dashboard"): search + bell + avatar
   - on onboarding screens: simple brand bar */
export default function Header({
  backable = false,
  onBack,
  screen,
  menu,
  setMenu,
  setSidebarOpen,
  notify,
  go,
  farmer,
  level = "beginner",
}) {
  const [q, setQ] = useState("");
  const inApp = screen === "dashboard";

  const search = (e) => {
    e.preventDefault();
    const term = q.trim().toLowerCase();
    if (!term || !go) return;
    const hit = levelItems(level).find(([label]) =>
      label.toLowerCase().includes(term),
    );
    if (hit) {
      go(hit[1]);
      setQ("");
    } else notify?.(`No ${getLevel(level).label} page found for "${q}"`);
  };

  return (
    <header className={`mx-top ${inApp ? "in-app" : "on-board"}`}>
      {inApp ? (
        <>
          <button
            className="mx-top-menu"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label="Open navigation"
          >
            <Menu size={22} />
          </button>
          <span className="mx-top-brand">
            <img src="/images/ui/logo.svg" alt="" width="30" height="30" />
            <b>Mana Polam</b>
          </span>
          <form className="mx-search" onSubmit={search} role="search">
            <Search size={16} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search Mana Polam"
              aria-label="Search pages"
            />
          </form>
          <div className="mx-top-actions">
            <span className={`lv-level-chip ${level}`} title="Your farming level">
              {getLevel(level).emoji} {getLevel(level).label}
            </span>
            <button
              className="mx-round"
              onClick={() => notify?.("No new notifications")}
              aria-label="Notifications"
            >
              <Bell size={19} />
              <i />
            </button>
            <button
              className="mx-avatar"
              onClick={() => setMenu(!menu)}
              aria-label="Account menu"
            >
              {initial(farmer?.name)}
            </button>
          </div>
        </>
      ) : (
        <>
          {backable && (
            <button className="mx-round dark" onClick={onBack} aria-label="Back">
              <ArrowLeft size={20} />
            </button>
          )}
          <span className="mx-top-brand big">
            <img src="/images/ui/logo.svg" alt="" width="40" height="40" />
            <span>
              <b>Mana Polam</b>
              <small>Smart Farming, Better Future</small>
            </span>
          </span>
          <span className="mx-top-spacer" />
        </>
      )}
    </header>
  );
}
