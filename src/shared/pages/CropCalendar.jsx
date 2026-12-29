import React, { useState } from "react";

const DAY = 86400000;

// Days each step takes, in the same order as your `stages` list (13 steps).
// These are example values: change them to match your crop and region.
// You can also give a stage its own length with `days` on the stage object.
const DEFAULT_DAYS = [7, 5, 3, 21, 10, 5, 35, 15, 20, 15, 7, 10, 14];

const addDays = (d, n) => new Date(d.getTime() + n * DAY);
const fmt = (d) =>
  d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
const toInput = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;

export default function CropCalendar({ stages, done }) {
  // Date the farmer starts step 1. Everything else is calculated from it.
  const [startValue, setStartValue] = useState(toInput(new Date()));

  const start = new Date(`${startValue}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Build the schedule in order: each step starts the day after the previous one ends
  let cursor = start;
  const schedule = stages.map((s, i) => {
    const days = s.days ?? DEFAULT_DAYS[i] ?? 7;
    const from = cursor;
    const to = addDays(from, days - 1);
    cursor = addDays(to, 1);

    let status = "upcoming";
    if (done.includes(i)) status = "completed";
    else if (today >= from && today <= to) status = "active";
    else if (today > to) status = "overdue";

    return { ...s, i, days, from, to, status };
  });

  const harvestEnd = schedule.length ? schedule[schedule.length - 1].to : start;

  return (
    <section className="mp-card mp-content-card">
      <h2>Crop Calendar</h2>

      <label className="mp-cal-start">
        Start date (Step 1)
        <input
          type="date"
          value={startValue}
          onChange={(e) => e.target.value && setStartValue(e.target.value)}
        />
      </label>
      <p className="mp-progress-note">
        {fmt(start)} {start.getFullYear()} → {fmt(harvestEnd)}{" "}
        {harvestEnd.getFullYear()}
      </p>

      {schedule.map((s) => (
        <div className={`mp-calendar-row ${s.status}`} key={s.name}>
          <span>STEP {s.i + 1}</span>
          <div className="mp-cal-main">
            <b>{s.name}</b>
            <small>
              {fmt(s.from)} – {fmt(s.to)} · {s.days} days
            </small>
          </div>
          <em className={`mp-cal-badge ${s.status}`}>{s.status}</em>
        </div>
      ))}
    </section>
  );
}
