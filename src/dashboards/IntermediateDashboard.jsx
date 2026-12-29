import React from "react";
import {
  Tractor,
  Ruler,
  Sprout,
  ListChecks,
  ChevronRight,
  Plus,
  Droplets,
  Wind,
  CloudSun,
  TrendingUp,
  Wallet,
  Leaf,
  Package,
  PieChart,
  AlertTriangle,
} from "lucide-react";
import useWeather, { weatherLabel } from "../mockup/useWeather.js";
import CropThumb from "../mockup/CropThumb.jsx";
import { allCrops, firstName, fmtDate, isOverdue, rupee } from "./shared.js";

export default function IntermediateDashboard({
  extra,
  farms,
  farmer,
  crop,
  stages,
  done,
  progress,
  tasks,
  setTasks,
  setForm,
  setModal,
  totalExpense,
  revenue,
  profit,
  offers = [],
  go,
}) {
  const weather = useWeather(farmer.location);
  const acres = farms.reduce((a, f) => a + (Number(f.area) || 0), 0);
  const crops = allCrops(farms);
  const open = tasks.map((t, i) => ({ ...t, i })).filter((t) => !t.done);
  const overdue = open.filter(isOverdue).length;
  const planner = [...open]
    .sort((a, b) => (a.due || "9999") .localeCompare(b.due || "9999"))
    .slice(0, 5);
  const perAcre = acres ? totalExpense / acres : 0;

  return (
    <div className="lv-intermediate">
      <div className="lv-ops-head">
        <div>
          <span className="lv-kicker dark">🧑🏽‍🌾 Intermediate · Farm Operations</span>
          <h1>{firstName(farmer)}'s Operations Board</h1>
          <p>Plan the season, track the work and keep an eye on costs.</p>
        </div>
        <button className="mx-btn" onClick={() => { setForm({ name: "", priority: "Medium" }); setModal("task"); }}>
          <Plus /> Plan a task
        </button>
      </div>

      {extra}
      <div className="lv-kpis">
        {[
          [Tractor, "Farms", farms.length, "farms", ""],
          [Ruler, "Acres", acres.toLocaleString("en-IN", { maximumFractionDigits: 1 }), "farms", "gold"],
          [Sprout, "Active crops", crops.length, "crops", "blue"],
          [ListChecks, "Open tasks", open.length, "calendar", overdue ? "red" : "violet", overdue ? `${overdue} overdue` : "On schedule"],
        ].map(([Icon, label, val, to, tone, note]) => (
          <button key={label} className="lv-kpi" onClick={() => go(to)}>
            <span className={`mx-stat-ic ${tone}`}><Icon size={22} /></span>
            <span><b>{val}</b><small>{label}</small>{note && <em className={overdue ? "warn" : ""}>{note}</em>}</span>
          </button>
        ))}
      </div>

      <div className="lv-two-wide">
        <section className="mx-card">
          <div className="mx-card-head">
            <h2>Crop monitoring</h2>
            <button className="mx-link-btn" onClick={() => go("farms")}>Manage <ChevronRight size={15} /></button>
          </div>
          <div className="lv-journey-bar">
            <CropThumb name={crop.name} size={46} emoji={crop.emoji} />
            <div>
              <b>{crop.name} · season journey</b>
              <div className="mp-progress"><i style={{ width: `${progress}%` }} /></div>
              <small>{done.length} of {stages.length} stages done · {progress}%</small>
            </div>
            <button className="mx-link-btn" onClick={() => go("journey")}>Open</button>
          </div>
          {crops.length === 0 && <p className="mx-empty">No crops added yet. Open a farm and tap “Add Crop”.</p>}
          <div className="mx-rows">
            {crops.map((c) => (
              <div className="mx-row" key={c.id}>
                <CropThumb name={c.name} size={42} />
                <span className="mx-row-main"><b>{c.name}</b><small>{c.farm} · {c.stage}{c.area ? ` · ${c.area} ac` : ""}</small></span>
                <span className={`mx-pill ${c.status === "Healthy" ? "" : "gold"}`}>{c.status}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="lv-stack">
          <button className="mx-weather-tile" onClick={() => go("weather")}>
            <span className="mx-wt-head"><CloudSun size={18} /> Field weather</span>
            {weather ? (
              <span className="mx-wt-body">
                <b>{Math.round(weather.temperature_2m)}°C</b>
                <span>
                  {weatherLabel(weather.weather_code)}
                  <small><Droplets size={12} /> {weather.relative_humidity_2m}% · <Wind size={12} /> {Math.round(weather.wind_speed_10m)} km/h</small>
                </span>
              </span>
            ) : (
              <span className="mx-wt-body off">Tap to check live weather</span>
            )}
          </button>
          <section className="mx-card lv-mini">
            <div className="mx-card-head"><h2>Mandi prices</h2><button className="mx-link-btn" onClick={() => go("market")}>Open <ChevronRight size={15} /></button></div>
            {offers.length ? (
              <div className="mx-rows">
                {offers.slice(0, 3).map((o) => (
                  <div className="mx-row" key={o.id}>
                    <span className="mx-row-ic"><TrendingUp size={18} /></span>
                    <span className="mx-row-main"><b>{o.buyer}</b><small>Your recorded offer</small></span>
                    <span className="mx-row-end">₹{Number(o.price).toLocaleString("en-IN")}<small>/quintal</small></span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mx-empty">Check today's mandi rate before you sell.</p>
            )}
          </section>
        </div>
      </div>

      <section className="mx-card">
        <div className="mx-card-head">
          <h2>Work planner</h2>
          <button className="mx-link-btn" onClick={() => go("calendar")}>Full calendar <ChevronRight size={15} /></button>
        </div>
        {planner.length === 0 && <p className="mx-empty">Nothing scheduled. Plan your next field operation.</p>}
        <div className="mx-rows">
          {planner.map((t) => (
            <label className={`mx-row ${isOverdue(t) ? "lv-overdue" : ""}`} key={t.i}>
              <input type="checkbox" className="mx-check" checked={t.done} onChange={() => setTasks((old) => old.map((x, j) => (j === t.i ? { ...x, done: true } : x)))} />
              <span className="mx-row-main">
                <b>{t.name}</b>
                <small>{isOverdue(t) && <><AlertTriangle size={12} /> Overdue · </>}{t.due ? fmtDate(t.due) : "No date"}{t.crop ? ` · ${t.crop}` : ""}</small>
              </span>
              {t.priority && <span className={`mx-pill ${t.priority.toLowerCase()}`}>{t.priority}</span>}
            </label>
          ))}
        </div>
      </section>

      <section className="mx-fin">
        <div><Wallet size={20} /><small>Expenses</small><b>{rupee(totalExpense)}</b></div>
        <div><TrendingUp size={20} /><small>Sales</small><b>{rupee(revenue)}</b></div>
        <div><Leaf size={20} /><small>Net</small><b className={profit < 0 ? "neg" : ""}>{rupee(profit)}</b></div>
        <p>Cost so far: {rupee(perAcre)} per acre. Calculated from records you entered. Not a yield or price forecast.</p>
      </section>

      <div className="mx-quick">
        {[["Irrigation", "irrigation", Droplets], ["Expenses", "finance", Wallet], ["Inventory", "inventory", Package], ["Profit & Loss", "reports", PieChart]].map(([l, id, Icon]) => (
          <button key={id} onClick={() => go(id)}><span><Icon size={22} /></span>{l}</button>
        ))}
      </div>
    </div>
  );
}
