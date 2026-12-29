import React from "react";
import {
  CheckCircle2,
  Circle,
  ChevronRight,
  Plus,
  Sprout,
  BookOpen,
  MessagesSquare,
  CloudSun,
  Lightbulb,
  Droplets,
  Wind,
  Footprints,
} from "lucide-react";
import useWeather, { weatherLabel } from "../mockup/useWeather.js";
import CropThumb from "../mockup/CropThumb.jsx";
import { allCrops, firstName } from "./shared.js";

const TIPS = [
  "Push a finger 5 cm into the soil. If it feels dry, it is time to water.",
  "Look under the leaves in the morning. Early pests are easiest to spot then.",
  "Write down what you spend today. Small notes add up to a clear picture at harvest.",
  "Water early in the morning or in the evening to lose less water to the sun.",
  "Remove weeds while they are small. They compete with your crop for water and food.",
  "Keep seed and fertilizer packets. The label tells you the right amount to use.",
  "Ask before you spray. A wrong spray can cost money and harm the crop.",
];

export default function BeginnerDashboard({
  extra,
  farms,
  farmer,
  crop,
  done,
  stages,
  progress,
  tasks,
  setTasks,
  setForm,
  setModal,
  go,
}) {
  const weather = useWeather(farmer.location);
  const crops = allCrops(farms);
  const current = stages.find((s) => s.status === "active") || stages[stages.length - 1];
  const finished = done.length >= stages.length;
  const pending = tasks.map((t, i) => ({ ...t, i })).filter((t) => !t.done).slice(0, 3);
  const tip = TIPS[Math.floor(Date.now() / 86400000) % TIPS.length];

  const steps = [
    { label: "Add your farm", ok: farms.length > 0, to: "farms" },
    { label: "Add the crop you grow", ok: crops.length > 0, to: "farms" },
    { label: "Write your first task", ok: tasks.length > 0, to: "calendar" },
    { label: "Finish your first farming step", ok: done.length > 0, to: "journey" },
  ];
  const stepsDone = steps.filter((s) => s.ok).length;

  return (
    <div className="lv-beginner">
      <section className="lv-hero-b">
        <div className="lv-hero-copy">
          <span className="lv-kicker">🌱 Beginner · Guided</span>
          <h1>Namaskaram, {firstName(farmer)}! 👋</h1>
          <p>You are doing great. Let's take one small step today.</p>
        </div>
      </section>

      {extra}

      <section className="mx-card lv-today">
        <div className="lv-today-top">
          <CropThumb name={crop.name} size={64} emoji={crop.emoji} />
          <div>
            <small className="lv-eyebrow">TODAY'S STEP · {crop.name}</small>
            <h2>{finished ? "All steps complete 🎉" : current?.name}</h2>
            <p>
              Step {Math.min(done.length + 1, stages.length)} of {stages.length}. Open the
              guide to see what to do and what to look for.
            </p>
          </div>
        </div>
        <div className="mp-progress"><i style={{ width: `${progress}%` }} /></div>
        <div className="lv-today-foot">
          <span>{done.length} of {stages.length} steps done</span>
          <button className="mx-btn" onClick={() => go("journey")}>
            <Footprints size={18} /> {done.length ? "Continue my journey" : "Start my journey"}
          </button>
        </div>
      </section>

      <div className="mx-grid-2">
        <section className="mx-card">
          <div className="mx-card-head">
            <h2>{stepsDone === steps.length ? "Setup complete 🎉" : "Get started"}</h2>
            <span className="lv-count">{stepsDone}/{steps.length}</span>
          </div>
          <div className="mx-rows">
            {steps.map((s) => (
              <button key={s.label} className={`mx-row mx-row-btn lv-check ${s.ok ? "ok" : ""}`} onClick={() => go(s.to)}>
                <span className="lv-check-ic">{s.ok ? <CheckCircle2 size={24} /> : <Circle size={24} />}</span>
                <span className="mx-row-main"><b>{s.label}</b></span>
                {!s.ok && <ChevronRight size={18} />}
              </button>
            ))}
          </div>
        </section>

        <section className="mx-card">
          <div className="mx-card-head">
            <h2>Today's tasks</h2>
            <button className="mx-link-btn" onClick={() => go("calendar")}>See all <ChevronRight size={15} /></button>
          </div>
          {pending.length === 0 && <p className="mx-empty">Nothing pending. Enjoy your day!</p>}
          <div className="mx-rows">
            {pending.map((t) => (
              <label className="mx-row lv-big-task" key={t.i}>
                <input
                  type="checkbox"
                  className="mx-check"
                  checked={t.done}
                  onChange={() => setTasks((old) => old.map((x, j) => (j === t.i ? { ...x, done: true } : x)))}
                />
                <span className="mx-row-main"><b>{t.name}</b></span>
              </label>
            ))}
          </div>
          <button className="mx-btn ghost block" onClick={() => { setForm({ name: "", priority: "Medium" }); setModal("task"); }}>
            <Plus /> Add a task
          </button>
        </section>
      </div>

      <div className="mx-grid-2">
        <button className="mx-weather-tile lv-weather" onClick={() => go("weather")}>
          <span className="mx-wt-head"><CloudSun size={18} /> Weather today</span>
          {weather ? (
            <span className="mx-wt-body">
              <b>{Math.round(weather.temperature_2m)}°C</b>
              <span>
                {weatherLabel(weather.weather_code)}
                <small><Droplets size={12} /> {weather.relative_humidity_2m}% · <Wind size={12} /> {Math.round(weather.wind_speed_10m)} km/h</small>
              </span>
            </span>
          ) : (
            <span className="mx-wt-body off">Tap to see today's weather for your village</span>
          )}
        </button>

        <section className="lv-tip">
          <span className="lv-tip-ic"><Lightbulb size={22} /></span>
          <div>
            <small className="lv-eyebrow">FARMER TIP OF THE DAY</small>
            <p>{tip}</p>
          </div>
        </section>
      </div>

      <h2 className="lv-section-title">What would you like to do?</h2>
      <div className="lv-big-tiles">
        {[
          ["Crop Guide", "See how to grow each crop", "crops", Sprout],
          ["Learning Centre", "Short lessons for beginners", "learning", BookOpen],
          ["Ask an Expert", "Get help from the community", "community", MessagesSquare],
          ["My Farm", "See your farm and crops", "farms", Footprints],
        ].map(([title, sub, id, Icon]) => (
          <button key={id} onClick={() => go(id)}>
            <span><Icon size={28} /></span>
            <b>{title}</b>
            <small>{sub}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
