import React from "react";
import { ChevronRight, Settings } from "lucide-react";
import { getLevel } from "../../levels/levelConfig.js";

/* Mobile "More" tab: every page of the farmer's level, grouped like the sidebar. */
export default function MorePage({ go, level = "beginner" }) {
  const cfg = getLevel(level);
  return (
    <>
      <div className="mx-page-head">
        <div>
          <h1>More</h1>
          <p>
            {cfg.emoji} {cfg.label} workspace · {cfg.tagline}
          </p>
        </div>
      </div>
      {cfg.groups.map((group) => (
        <section className="mx-card lv-more-group" key={group.title}>
          <h2>{group.title}</h2>
          <div className="mx-rows">
            {group.items.map(([label, id, Icon]) => (
              <button key={id} className="mx-row mx-row-btn" onClick={() => go(id)}>
                <span className="mx-row-ic"><Icon size={19} /></span>
                <span className="mx-row-main"><b>{label}</b></span>
                <ChevronRight size={18} />
              </button>
            ))}
          </div>
        </section>
      ))}
      <section className="mx-card lv-more-group">
        <div className="mx-rows">
          <button className="mx-row mx-row-btn" onClick={() => go("settings")}>
            <span className="mx-row-ic"><Settings size={19} /></span>
            <span className="mx-row-main"><b>Profile Settings</b></span>
            <ChevronRight size={18} />
          </button>
        </div>
      </section>
    </>
  );
}
