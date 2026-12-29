import React from "react";
import { Plus, Trash2 } from "lucide-react";
import CropThumb from "../../mockup/CropThumb.jsx";

const today = () => new Date().toISOString().slice(0, 10);
const fmt = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "");

export default function HarvestSales({ harvests, sales, setHarvests, setSales, setForm, setModal }) {
  const rows = [
    ...harvests.map((h) => ({ ...h, kind: "harvest" })),
    ...sales.map((s) => ({ ...s, kind: "sale" })),
  ].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const open = (m) => { setForm({ date: today(), quantity: "", amount: "" }); setModal(m); };
  const remove = (r) => (r.kind === "harvest" ? setHarvests : setSales)((o) => o.filter((x) => x.id !== r.id));
  const total = sales.reduce((a, s) => a + Number(s.amount || 0), 0);

  return (
    <>
      <div className="mx-page-head">
        <div><h1>Harvest & Sales</h1><p>Record what you harvested and what you sold. Enter actual weights and prices.</p></div>
        <div className="mx-actions" style={{ margin: 0 }}>
          <button className="mx-btn ghost" onClick={() => open("sale")}><Plus /> Record Sale</button>
          <button className="mx-btn" onClick={() => open("harvest")}><Plus /> Add Record</button>
        </div>
      </div>
      <div className="mx-stats">
        <div className="mx-stat"><span className="mx-stat-ic"><Plus size={20} /></span><span><b>{harvests.length}</b><small>Harvest records</small></span></div>
        <div className="mx-stat"><span className="mx-stat-ic gold"><Plus size={20} /></span><span><b>{sales.length}</b><small>Sales</small></span></div>
        <div className="mx-stat"><span className="mx-stat-ic blue"><Plus size={20} /></span><span><b>₹{total.toLocaleString("en-IN")}</b><small>Total sales</small></span></div>
      </div>
      <div className="mx-card">
        {rows.length === 0 && <p className="mx-empty">No records yet. Tap “Add Record” after your first harvest.</p>}
        <div className="mx-rows">
          {rows.map((r) => (
            <div className="mx-row" key={`${r.kind}-${r.id}`}>
              <CropThumb name={r.crop || r.name || ""} size={46} />
              <span className="mx-row-main">
                <b>{r.crop || r.name || (r.kind === "sale" ? "Sale" : "Harvest")}</b>
                <small>{r.kind === "harvest" ? "Harvest" : "Sold"}: {r.quantity} {r.unit || "Quintal"}{r.grade ? ` · Grade ${r.grade}` : ""}</small>
              </span>
              <span className="mx-row-end">
                {r.kind === "sale" ? `₹${Number(r.amount).toLocaleString("en-IN")}` : <span className="mx-pill">Harvested</span>}
                <small>{fmt(r.date)}</small>
              </span>
              <button className="mx-icon-btn del" onClick={() => remove(r)} aria-label="Delete record"><Trash2 size={17} /></button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
