import React, { useState } from "react";
import { Plus, CalendarDays, Trash2, Circle, CheckCircle2 } from "lucide-react";

const today = () => new Date().toISOString().slice(0, 10);
const fmt = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function FarmTasks({ tasks, setTasks, setForm, setModal }) {
  const [tab, setTab] = useState("Upcoming");
  const withIdx = tasks.map((t, i) => ({ ...t, i }));
  const overdue = withIdx.filter((t) => !t.done && t.due && t.due < today());
  const completed = withIdx.filter((t) => t.done);
  const upcoming = withIdx.filter((t) => !t.done && !(t.due && t.due < today()));
  const list = tab === "Upcoming" ? upcoming : tab === "Overdue" ? overdue : completed;
  const toggle = (i) => setTasks((o) => o.map((x, j) => (j === i ? { ...x, done: !x.done } : x)));
  const remove = (i) => setTasks((o) => o.filter((_, j) => j !== i));

  return (
    <>
      <div className="mx-page-head">
        <div><h1>Tasks & Reminders</h1><p>Stay on track with your farm work.</p></div>
        <button className="mx-btn" onClick={() => { setForm({ name: "", priority: "Medium" }); setModal("task"); }}><Plus /> Add Task</button>
      </div>
      <div className="mx-tabs">
        {[["Upcoming", upcoming.length], ["Overdue", overdue.length], ["Completed", completed.length]].map(([t, n]) => (
          <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t} ({n})</button>
        ))}
      </div>
      <div className="mx-card">
        {list.length === 0 && <p className="mx-empty">{tab === "Completed" ? "No completed tasks yet." : tab === "Overdue" ? "Nothing overdue. Great!" : "No upcoming tasks. Add one to get started."}</p>}
        <div className="mx-rows">
          {list.map((t) => (
            <div className="mx-row" key={t.i}>
              <button className={`mx-tick ${t.done ? "on" : ""}`} onClick={() => toggle(t.i)} aria-label={t.done ? "Mark as not done" : "Mark as done"}>
                {t.done ? <CheckCircle2 size={26} /> : <Circle size={26} />}
              </button>
              <span className="mx-row-main">
                <b style={t.done ? { textDecoration: "line-through", color: "var(--ink-3)" } : null}>{t.name}</b>
                <small><CalendarDays size={12} /> {t.due ? fmt(t.due) : "No due date"}{t.crop ? ` · ${t.crop}` : ""}</small>
              </span>
              {t.priority && <span className={`mx-pill ${t.priority.toLowerCase()}`}>{t.priority}</span>}
              <button className="mx-icon-btn del" onClick={() => remove(t.i)} aria-label="Delete task"><Trash2 size={17} /></button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
