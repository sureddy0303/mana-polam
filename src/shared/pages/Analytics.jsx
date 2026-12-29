import React, { useMemo, useState } from "react";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

const inr = (n) => `₹ ${Math.round(n).toLocaleString("en-IN")}`;
const periods = [["All time", 0], ["Last 30 days", 30], ["Last 90 days", 90], ["Last 12 months", 365]];

export default function Analytics({ expenses = [], sales = [] }) {
  const [days, setDays] = useState(0);
  const { rev, exp, byCrop } = useMemo(() => {
    const from = days ? new Date(Date.now() - days * 864e5).toISOString().slice(0, 10) : "";
    const ok = (r) => !from || !r.date || r.date >= from;
    const E = expenses.filter(ok), S = sales.filter(ok);
    const map = {};
    E.forEach((e) => { const k = e.crop || "Unassigned"; (map[k] ||= { rev: 0, exp: 0 }).exp += Number(e.amount || 0); });
    S.forEach((s) => { const k = s.crop || "Unassigned"; (map[k] ||= { rev: 0, exp: 0 }).rev += Number(s.amount || 0); });
    return {
      rev: S.reduce((a, s) => a + Number(s.amount || 0), 0),
      exp: E.reduce((a, e) => a + Number(e.amount || 0), 0),
      byCrop: Object.entries(map).map(([crop, v]) => ({ crop, net: v.rev - v.exp })).sort((a, b) => b.net - a.net),
    };
  }, [expenses, sales, days]);
  const net = rev - exp;
  const max = Math.max(1, ...byCrop.map((c) => Math.abs(c.net)));

  return (
    <>
      <div className="mx-page-head">
        <div><h1>Profit & Loss</h1><p>Based only on expenses and sales you have recorded.</p></div>
        <select className="mx-select" style={{ width: "auto" }} value={days} onChange={(e) => setDays(+e.target.value)} aria-label="Period">
          {periods.map(([l, d]) => <option key={l} value={d}>{l}</option>)}
        </select>
      </div>
      <div className="mx-pl">
        <div className="rev"><TrendingUp size={20} /><small>Total Revenue</small><b>{inr(rev)}</b></div>
        <div className="exp"><Wallet size={20} /><small>Total Expenses</small><b>{inr(exp)}</b></div>
        <div className={net < 0 ? "loss" : "profit"}>{net < 0 ? <TrendingDown size={20} /> : <TrendingUp size={20} />}<small>Net {net < 0 ? "Loss" : "Profit"}</small><b>{inr(net)}</b></div>
      </div>
      <section className="mx-card">
        <h2>Crop-wise Profit / Loss</h2>
        {byCrop.length === 0 && <p className="mx-empty">Add expenses and sales (choosing the crop) to see crop-wise results.</p>}
        {byCrop.map((c) => (
          <div className="mx-bar-row" key={c.crop}>
            <span>{c.crop}</span>
            <div className="mx-bar-track"><i className={c.net < 0 ? "neg" : ""} style={{ width: `${(Math.abs(c.net) / max) * 100}%` }} /></div>
            <b className={c.net < 0 ? "neg" : ""}>{c.net < 0 ? "-" : ""}{Math.abs(Math.round(c.net)).toLocaleString("en-IN")}</b>
          </div>
        ))}
        <p className="mx-note-line">Add all labour, input, transport and other costs for a more complete result.</p>
      </section>
    </>
  );
}
