import React from "react";
import { Lock } from "lucide-react";
import { getLevel, lowestLevelFor } from "../../levels/levelConfig.js";

/* Shown if someone reaches a page that is not part of their level
   (for example from an old bookmark or a shared shortcut). */
export default function LevelLocked({ level, pageId, go }) {
  const need = getLevel(lowestLevelFor(pageId));
  return (
    <section className="mx-card lv-locked">
      <span className="lv-locked-ic"><Lock size={28} /></span>
      <h1>Not part of your {getLevel(level).label} workspace</h1>
      <p>
        This tool is available from the <b>{need.label}</b> level. You can switch your
        level any time from Profile &amp; Settings.
      </p>
      <div className="lv-locked-actions">
        <button className="mx-btn" onClick={() => go("home")}>Back to my dashboard</button>
        <button className="mx-btn ghost" onClick={() => go("profile")}>Change level</button>
      </div>
    </section>
  );
}
