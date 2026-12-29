import React from "react";
import {
  ChevronRight,
  Activity,
  Bug,
  PieChart,
  Bot,
  ShieldCheck,
  Leaf,
  Users,
  ShoppingCart,
  AlertTriangle,
  CheckCircle2,
  Info,
  CloudSun,
} from "lucide-react";
import useWeather, { weatherLabel } from "../mockup/useWeather.js";
import { allCrops, firstName, isOverdue, rupee } from "./shared.js";

const pct = (n) => `${Math.round(n)}%`;

export default function ExpertDashboard({
  extra,
  farms,
  farmer,
  tasks,
  expenses,
  harvests = [],
  sales = [],
  stages,
  done,
  totalExpense,
  revenue,
  profit,
  go,
}) {
  const weather = useWeather(farmer.location);
  const acres = farms.reduce((a, f) => a + (Number(f.area) || 0), 0);
  const crops = allCrops(farms);
  const overdue = tasks.filter(isOverdue).length;
  const doneTasks = tasks.filter((t) => t.done).length;

  const margin = revenue > 0 ? (profit / revenue) * 100 : null;
  const perAcre = acres ? totalExpense / acres : 0;
  const taskRate = tasks.length ? (doneTasks / tasks.length) * 100 : 0;
  const completeness = Math.min(
    100,
    ((farms.length > 0) + (crops.length > 0) + (expenses.length > 0) + (harvests.length > 0) + (sales.length > 0) + (done.length > 0)) * (100 / 6),
  );

  /* spend breakdown: group by expense name, show top 5 */
  const byName = {};
  expenses.forEach((e) => { byName[e.name] = (byName[e.name] || 0) + Number(e.amount || 0); });
  const spend = Object.entries(byName).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const spendMax = spend[0]?.[1] || 1;

  /* decision signals: simple rules over the farmer's own records + live weather */
  const signals = [];
  if (overdue) signals.push(["warn", `${overdue} overdue task${overdue > 1 ? "s" : ""}`, "Review the work plan and reschedule.", "calendar", "Open tasks"]);
  if (weather?.relative_humidity_2m >= 80) signals.push(["warn", `High humidity (${weather.relative_humidity_2m}%)`, "Conditions favour fungal disease. Scout your crop.", "health", "Check crop health"]);
  if (weather?.wind_speed_10m >= 25) signals.push(["warn", `Strong wind (${Math.round(weather.wind_speed_10m)} km/h)`, "Avoid spraying today to limit drift.", "weather", "See forecast"]);
  if (totalExpense > 0 && profit < 0) signals.push(["warn", "Spend is above recorded sales", "Review cost lines and compare with market price.", "reports", "Open analytics"]);
  if (crops.length > 0 && harvests.length === 0) signals.push(["info", "No harvest records yet", "Record harvest quantity to unlock accurate returns.", "harvest", "Add harvest"]);
  if (crops.length === 0) signals.push(["info", "No crops on your farms", "Add crops to a farm to start tracking.", "farms", "Open portfolio"]);
  if (signals.length === 0) signals.push(["ok", "No alerts", "Your records and conditions look healthy right now.", null, null]);

  const kpis = [
    ["Net return", rupee(profit), profit < 0 ? "bad" : "good", `${rupee(revenue)} sales − ${rupee(totalExpense)} cost`],
    ["Margin", margin === null ? "—" : pct(margin), margin !== null && margin < 0 ? "bad" : "", margin === null ? "Needs sales records" : "Net ÷ sales"],
    ["Cost / acre", rupee(perAcre), "", `${acres.toLocaleString("en-IN", { maximumFractionDigits: 1 })} acres in total`],
    ["Task completion", pct(taskRate), "", `${doneTasks} of ${tasks.length} done`],
    ["Data completeness", pct(completeness), "", "Farm, crop, cost, harvest, sales"],
  ];

  return (
    <div className="lv-expert">
      <section className="lv-cmd">
        <div>
          <span className="lv-kicker">🧑🏽‍🔬 Expert · Intelligence Command Centre</span>
          <h1>{firstName(farmer)}'s Farm Intelligence</h1>
          <p>
            {farms.length} farm{farms.length === 1 ? "" : "s"} · {crops.length} crop{crops.length === 1 ? "" : "s"} · {acres.toLocaleString("en-IN", { maximumFractionDigits: 1 })} acres
            {weather ? ` · ${Math.round(weather.temperature_2m)}°C, ${weatherLabel(weather.weather_code)}` : ""}
          </p>
        </div>
        <div className="lv-cmd-actions">
          <button className="lv-ghost-btn" onClick={() => go("reports")}><PieChart size={16} /> Analytics</button>
          <button className="lv-ghost-btn" onClick={() => go("assistant")}><Bot size={16} /> Ask AI</button>
        </div>
        <div className="lv-console">
          {kpis.map(([label, val, tone, note]) => (
            <div key={label} className={`lv-console-tile ${tone}`}>
              <small>{label}</small>
              <b>{val}</b>
              <em>{note}</em>
            </div>
          ))}
        </div>
      </section>

      {extra}
      <div className="lv-two-wide">
        <section className="mx-card">
          <div className="mx-card-head">
            <h2><Activity size={18} /> Decision support</h2>
          </div>
          <div className="lv-signals">
            {signals.map(([tone, title, text, to, cta]) => {
              const Icon = tone === "warn" ? AlertTriangle : tone === "ok" ? CheckCircle2 : Info;
              return (
                <div key={title} className={`lv-signal ${tone}`}>
                  <Icon size={20} />
                  <span><b>{title}</b><small>{text}</small></span>
                  {to && <button className="mx-link-btn" onClick={() => go(to)}>{cta} <ChevronRight size={14} /></button>}
                </div>
              );
            })}
          </div>
          <p className="lv-fine">Rule-based checks on your own records and live weather. Not a yield or price forecast.</p>
        </section>

        <section className="mx-card">
          <div className="mx-card-head">
            <h2>Where the money goes</h2>
            <button className="mx-link-btn" onClick={() => go("finance")}>Expenses <ChevronRight size={15} /></button>
          </div>
          {spend.length === 0 && <p className="mx-empty">No expenses recorded yet.</p>}
          <div className="lv-bars">
            {spend.map(([name, amt]) => (
              <div key={name} className="lv-bar">
                <span><b>{name}</b><em>{rupee(amt)} · {pct((amt / totalExpense) * 100)}</em></span>
                <i><u style={{ width: `${(amt / spendMax) * 100}%` }} /></i>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="mx-card">
        <div className="mx-card-head">
          <h2>Farm portfolio</h2>
          <button className="mx-link-btn" onClick={() => go("farms")}>Open portfolio <ChevronRight size={15} /></button>
        </div>
        <div className="mx-table-wrap">
          <table className="mx-table">
            <thead>
              <tr><th>Farm</th><th>Location</th><th>Area (ac)</th><th>Crops</th><th>Soil</th><th>Irrigation</th><th>Status</th></tr>
            </thead>
            <tbody>
              {farms.map((f) => (
                <tr key={f.id}>
                  <td><b>{f.farm}</b></td>
                  <td>{f.location}</td>
                  <td>{Number(f.area) || 0}</td>
                  <td>{(f.crops || []).map((c) => c.name).join(", ") || "—"}</td>
                  <td>{f.soil || "—"}</td>
                  <td>{f.irrigation || "—"}</td>
                  <td><span className="mx-pill">{f.status || "Active"}</span></td>
                </tr>
              ))}
              <tr className="lv-total">
                <td colSpan={2}><b>Total</b></td>
                <td><b>{acres.toLocaleString("en-IN", { maximumFractionDigits: 1 })}</b></td>
                <td colSpan={4}>{crops.length} crop{crops.length === 1 ? "" : "s"} · {harvests.length} harvest records · {sales.length} sales</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <h2 className="lv-section-title">Expert modules</h2>
      <div className="lv-modules">
        {[
          ["Crop Health AI", "Pest & disease diagnosis", "health", Bug],
          ["Analytics & P&L", "Crop-wise returns", "reports", PieChart],
          ["AI Assistant", "Ask anything on your farm", "assistant", Bot],
          ["Marketplace", "Inputs and produce", "marketplace", ShoppingCart],
          ["Govt. Schemes", "Subsidies and support", "schemes", ShieldCheck],
          ["Organic Farming", "Soil health practices", "organic", Leaf],
          ["Community", "Experts and peers", "community", Users],
          ["Weather", "Live field forecast", "weather", CloudSun],
        ].map(([title, sub, id, Icon]) => (
          <button key={id} onClick={() => go(id)}>
            <span><Icon size={22} /></span>
            <b>{title}</b>
            <small>{sub}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
