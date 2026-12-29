import React from "react";
import { Sprout, LogOut } from "lucide-react";
import { useT } from "../i18n.js";
import { getLevel } from "../levels/levelConfig.js";

/* The sidebar is built from the farmer's level, so a Beginner only sees
   Beginner pages, an Intermediate sees Intermediate pages, and so on. */
export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  farmer,
  page,
  go,
  logout,
  level = "beginner",
}) {
  const t = useT();
  const cfg = getLevel(level);
  return (
    <>
      <button
        className={`mx-scrim ${sidebarOpen ? "show" : ""}`}
        onClick={() => setSidebarOpen(false)}
        aria-label="Close navigation"
      />
      <aside className={`mx-side ${sidebarOpen ? "open" : ""}`} data-level={cfg.id}>
        <div className="mx-side-brand">
          <img src="/images/ui/logo.svg" alt="" width="34" height="34" />
          <span>
            <b>Mana Polam</b>
            <small>Smart Farming, Better Future</small>
          </span>
        </div>

        <div className="lv-side-level" data-level={cfg.id}>
          <span className="lv-side-emoji">{cfg.emoji}</span>
          <span>
            <b>{cfg.label} workspace</b>
            <small>{cfg.tagline}</small>
          </span>
        </div>

        <nav className="mx-side-nav" aria-label={`${cfg.label} navigation`}>
          {cfg.groups.map((group) => (
            <React.Fragment key={group.title}>
              <small className="mx-side-label">{t(group.title)}</small>
              {group.items.map(([label, id, Icon]) => (
                <button
                  key={id}
                  className={page === id ? "active" : ""}
                  aria-current={page === id ? "page" : undefined}
                  onClick={() => go(id)}
                >
                  <Icon size={18} />
                  <span>{t(label)}</span>
                </button>
              ))}
            </React.Fragment>
          ))}
        </nav>

        <div className="mx-side-foot">
          <div className="mx-side-level">
            <Sprout size={26} />
            <span>
              <b>{cfg.label} Level</b>
              <small>{farmer?.name || "Farmer"}</small>
            </span>
          </div>
          <button className="mx-side-out" onClick={logout}>
            <LogOut size={17} /> {t("Sign out")}
          </button>
        </div>
      </aside>
    </>
  );
}
