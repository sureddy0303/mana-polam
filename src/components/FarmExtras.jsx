import React, { useState } from "react";
import { Landmark, Mic, Sun, Check, Lock, Play, ChevronDown, MapPin, Plus, ChevronLeft, ChevronRight, Volume2, Phone, CloudSun, TrendingUp, MessagesSquare, Bug, Footprints, BookOpen } from "lucide-react";
import { useT, useLang, langInfo } from "../i18n.js";
import { STEPS, VIDEO_IDS, videoLink, costFor, rs } from "../data/farmData.js";
import useWeather, { weatherLabel } from "../mockup/useWeather.js";
import CropThumb from "../mockup/CropThumb.jsx";
import { getLevel, canOpen } from "../levels/levelConfig.js";
import "./FarmExtras.css";

/* Read text aloud (Telugu or English) for farmers who find reading hard */
export function ReadAloud({ text }) {
  const t = useT(), lang = useLang();
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  const speak = () => {
    const spoken = text;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = t(text) === text && lang !== "en" ? "en-IN" : langInfo(lang).speech; u.rate = 0.9;
    window.speechSynthesis.speak(u);
  };
  return <button className="fx-btn ghost" onClick={speak}><Volume2 size={16} /> {t("Listen")}</button>;
}

/* Big one-tap tiles for the things a farmer does most. Only pages open for the level are shown. */
export function QuickActions({ level, go }) {
  const t = useT();
  const all = [
    ["Today's steps", "journey", Footprints], ["Weather", "weather", CloudSun], ["Mandi Prices", "market", TrendingUp],
    ["Crop problem", "health", Bug], ["Ask an Expert", "community", MessagesSquare], ["Crop Guide", "crops", BookOpen], ["Govt Schemes", "schemes", Landmark],
  ].filter(([, id]) => canOpen(level, id));
  return (
    <section className="fx-quick" aria-label={t("Quick actions")}>
      {all.map(([label, id, Icon]) => (
        <button key={id} onClick={() => go(id)}><Icon size={30} /><b>{t(label)}</b></button>
      ))}
      <a href="tel:18001801551"><Phone size={30} /><b>{t("Call Kisan helpline")}</b><small>1800-180-1551</small></a>
    </section>
  );
}

/* A+ / A- text size for farmers who find text small */
export function TextSize() {
  const t = useT();
  const [big, setBig] = useState(() => localStorage.getItem("mp_big") === "1");
  React.useEffect(() => {
    document.documentElement.style.fontSize = big ? "20px" : "";
    try { localStorage.setItem("mp_big", big ? "1" : "0"); } catch {}
  }, [big]);
  return <button className="fx-btn ghost fx-size" onClick={() => setBig(!big)} aria-pressed={big}>{big ? "A-" : "A+"} {t("Text size")}</button>;
}

/* Route map: 13 steps, done in order. Shown on every level's dashboard. */
export function FarmRoadmap({ done = [], setDone, cropName = "your crop" }) {
  const t = useT(), lang = useLang();
  const next = STEPS.findIndex((_, i) => !done.includes(i));
  const [open, setOpen] = useState(next < 0 ? 0 : next);
  const finish = (i) => { setDone((d) => [...new Set([...d, i])]); setOpen(i + 1 < STEPS.length ? i + 1 : i); };
  return (
    <section className="fx-card fx-road" aria-label={t("Your farming route map")}>
      <div className="fx-road-head">
        <div><h2>🧭 {t("Your farming route map")}</h2><p>{t("Follow the steps one by one. Tap a step to see how to do it.")}</p></div>
        <span className="fx-pill">{done.length}/{STEPS.length} {t("steps done")}</span>
      </div>
      <div className="fx-bar"><i style={{ width: `${(done.length / STEPS.length) * 100}%` }} /></div>
      <ol className="fx-steps">
        {STEPS.map((s, i) => {
          const isDone = done.includes(i), isNow = i === next, locked = !isDone && !isNow;
          const vid = VIDEO_IDS[s.n];
          return (
            <li key={s.n} className={`fx-step ${isDone ? "done" : isNow ? "now" : "up"}`}>
              <button className="fx-step-btn" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span className="fx-dot">{isDone ? <Check size={18} /> : locked ? <Lock size={14} /> : i + 1}</span>
                <span className="fx-step-name"><b>{s.icon} {t(s.n)}</b>
                  <small>{isDone ? t("Completed") : isNow ? t("Do this now") : t("Upcoming")}</small></span>
                <ChevronDown size={18} className={open === i ? "rot" : ""} />
              </button>
              {open === i && (
                <div className="fx-step-body">
                  <h4>{t("How to do it")}</h4>
                  <ol>{s.how.map((h) => <li key={h}>{t(h)}</li>)}</ol>
                  {vid ? <iframe className="fx-video" title={s.n} src={`https://www.youtube.com/embed/${vid}`} allowFullScreen /> : null}
                  <div className="fx-actions">
                    <ReadAloud text={`${t(s.n)}. ${s.how.map(t).join(". ")}`} />
                    <a className="fx-btn alt" target="_blank" rel="noreferrer" href={videoLink(s.n, cropName, langInfo(lang).name)}><Play size={16} /> {t("Watch demo video")}</a>
                    {isNow && <button className="fx-btn" onClick={() => finish(i)}><Check size={16} /> {t("Mark this step done")}</button>}
                    {isDone && i === Math.max(...done) && <button className="fx-btn ghost" onClick={() => setDone((d) => d.filter((x) => x !== i))}>{t("Undo")}</button>}
                    {locked && <small className="fx-lock">{t("Finish the earlier step first")}</small>}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* Farms and crops the farmer has added */
export function FarmsAndCrops({ farms = [], go }) {
  const t = useT();
  return (
    <section className="fx-card" aria-label={t("My farms and crops")}>
      <div className="fx-road-head"><h2>🌾 {t("My farms and crops")}</h2>
        <button className="fx-btn alt" onClick={() => go("farms")}><Plus size={16} /> {t("Add farm or crop")}</button></div>
      {farms.length === 0 && <p className="fx-empty">{t("No farm added yet")}</p>}
      <div className="fx-farms">
        {farms.map((f) => (
          <article key={f.id} className="fx-farm">
            <b>{f.farm}</b>
            <small><MapPin size={13} /> {f.location || "-"} · {Number(f.area) || 0} {t("acres")}</small>
            <div className="fx-crops">
              {(f.crops || []).length === 0 && <span className="fx-empty">{t("No crops yet")}</span>}
              {(f.crops || []).map((c) => (
                <span className="fx-crop" key={c.id || c.name}><CropThumb name={c.name} size={36} /><span>{c.name}<small>{c.area ? `${c.area} ${t("acres")}` : ""}</small></span></span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* Estimated cost box: used in Crop Planner */
export function CostBox({ name, acres = 1 }) {
  const t = useT(), c = costFor(name);
  if (!c) return null;
  return (
    <div className="fx-cost">
      <h4>💰 {t("Estimated cost per acre")}: <b>{rs(c.total)}</b></h4>
      <ul>{c.parts.map(([p, v]) => <li key={p}><span>{t(p)}</span><b>{rs(v)}</b></li>)}</ul>
      {acres > 1 && <p><b>{t("Total for your farm size")}: {rs(c.total * acres)}</b></p>}
      <small>{t("Approximate. Real cost changes with place, season and prices.")}</small>
    </div>
  );
}

/* Previous / Next page strip at the bottom of every page, following the level's menu order */
export function PageFlow({ level, page, go }) {
  const t = useT();
  const list = getLevel(level).groups.flatMap((g) => g.items);
  const i = list.findIndex(([, id]) => id === page);
  if (i < 0) return null;
  const prev = list[i - 1], nxt = list[i + 1];
  return (
    <nav className="fx-flow" aria-label="Page flow">
      {prev ? <button onClick={() => go(prev[1])}><ChevronLeft size={18} /><span><small>{t("Previous")}</small>{t(prev[0])}</span></button> : <span />}
      {nxt ? <button className="next" onClick={() => go(nxt[1])}><span><small>{t("Next page")}</small>{t(nxt[0])}</span><ChevronRight size={18} /></button> : <span />}
    </nav>
  );
}

/* Mic button: speak a word (Telugu or English) and it fills the search box */
export function VoiceMic({ onText }) {
  const lang = useLang(), t = useT();
  const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
  if (!SR) return null;
  const listen = () => {
    const r = new SR(); r.lang = langInfo(lang).speech;
    r.onresult = (e) => onText(e.results[0][0].transcript.replace(/[.!?]$/, ""));
    r.start();
  };
  return <button type="button" className="fx-mic" onClick={listen} aria-label={t("Speak")}><Mic size={20} /></button>;
}

/* "Today" card: the current step + live weather + one plain instruction. No other farming app joins these. */
export function TodayCard({ done = [], location }) {
  const t = useT(), lang = useLang(), w = useWeather(location);
  const i = STEPS.findIndex((_, k) => !done.includes(k));
  const step = STEPS[i < 0 ? STEPS.length - 1 : i];
  let advice = "Good day for field work. Do today's step.";
  if (w) {
    if (w.weather_code >= 51) advice = "It is raining. Do not spray or add fertilizer today. Check that water drains from the field.";
    else if (w.wind_speed_10m > 20) advice = "Wind is strong. Do not spray medicine today.";
    else if (w.temperature_2m >= 38) advice = "Very hot. Work early morning or evening and water the crop then.";
  }
  const line = `${t(step.n)}. ${t(advice)}`;
  return (
    <section className="fx-card fx-today" aria-label={t("Today")}>
      <div className="fx-today-wx"><Sun size={28} />{w ? <b>{Math.round(w.temperature_2m)}°C <small>{t(weatherLabel(w.weather_code))}</small></b> : <small>{t("Weather needs internet")}</small>}</div>
      <div className="fx-today-main"><small>{t("Today's step")}</small><h2>{step.icon} {t(step.n)}</h2><p>{t(advice)}</p></div>
      <ReadAloud text={line} />
    </section>
  );
}
