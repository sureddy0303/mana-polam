import React, { useEffect, useState } from "react";
import { Search, RefreshCw, Trash2, Plus, Info } from "lucide-react";
import { Input } from "../../utils.jsx";

const API_KEY = import.meta.env?.VITE_DATA_GOV_API_KEY;
const RESOURCE = "9ef84268-d588-465a-a308-a864a43d0070";
const states = ["Telangana", "Andhra Pradesh", "Karnataka", "Maharashtra", "Tamil Nadu"];
const commodities = ["Cotton", "Paddy(Dhan)(Common)", "Chilli Red", "Maize", "Groundnut", "Tomato", "Onion", "Turmeric"];

/* Sample rows are shown ONLY when no API key is configured, and are labelled as sample. */
const SAMPLE = [
  ["Nalgonda", 6800, 7260, 7000],
  ["Suryapet", 6700, 7100, 6900],
  ["Miryalaguda", 6750, 7200, 6900],
];

async function load(state, commodity) {
  const u = `https://api.data.gov.in/resource/${RESOURCE}?api-key=${API_KEY}&format=json&limit=100&filters[state.keyword]=${encodeURIComponent(state)}&filters[commodity]=${encodeURIComponent(commodity)}`;
  const r = await fetch(u);
  if (!r.ok) throw new Error("Mandi service did not respond.");
  const j = await r.json();
  return (j.records || []).map((x) => ({ market: x.market, min: +x.min_price, max: +x.max_price, modal: +x.modal_price, date: x.arrival_date }));
}

export default function MarketPrices({ offers, setOffers, form, setForm, notify }) {
  const [state, setState] = useState("Telangana");
  const [commodity, setCommodity] = useState("Cotton");
  const [rows, setRows] = useState([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [updated, setUpdated] = useState("");
  const live = Boolean(API_KEY);

  const search = async () => {
    setErr("");
    if (!live) {
      setRows(SAMPLE.map(([market, min, max, modal]) => ({ market, min, max, modal, date: "sample" })));
      return;
    }
    setBusy(true);
    try {
      const r = await load(state, commodity);
      setRows(r);
      setUpdated(new Date().toLocaleString("en-IN"));
      if (!r.length) setErr("No prices reported for this selection today. Try another commodity or state.");
    } catch (e) {
      setErr(e.message || "Could not load prices.");
    } finally {
      setBusy(false);
    }
  };
  useEffect(() => { search(); /* eslint-disable-next-line */ }, []);

  return (
    <>
      <div className="mx-page-head">
        <div><h1>Mandi Prices</h1><p>Compare prices before you sell, and keep your buyer offers.</p></div>
        <button className="mx-btn ghost" onClick={search} disabled={busy}><RefreshCw size={16} /> {busy ? "Loading…" : "Refresh Data"}</button>
      </div>

      <div className="mx-card">
        <div className="mx-two">
          <label className="mp-field"><span>State</span>
            <select value={state} onChange={(e) => setState(e.target.value)}>{states.map((s) => <option key={s}>{s}</option>)}</select></label>
          <label className="mp-field"><span>Commodity</span>
            <select value={commodity} onChange={(e) => setCommodity(e.target.value)}>{commodities.map((s) => <option key={s}>{s}</option>)}</select></label>
        </div>
        <button className="mx-btn block" onClick={search}><Search /> Search</button>

        {!live && (
          <div className="mx-note" style={{ marginTop: 14 }}>
            <Info size={16} /> Showing <b>sample data</b> only. Set <code>VITE_DATA_GOV_API_KEY</code> in <code>.env</code> to load real prices from data.gov.in (AGMARKNET).
          </div>
        )}
        {err && <p className="mx-err">{err}</p>}

        {rows.length > 0 && (
          <div className="mx-table-wrap">
            <table className="mx-table">
              <thead><tr><th>Market</th><th>Min</th><th>Max</th><th>Modal</th><th>Date</th></tr></thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td>{r.market}</td><td>{r.min?.toLocaleString("en-IN")}</td><td>{r.max?.toLocaleString("en-IN")}</td><td><b>{r.modal?.toLocaleString("en-IN")}</b></td><td>{r.date}{r.date === "sample" && <span className="mx-sample">Sample</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mx-note-line">Prices in ₹ per quintal. Source: Government of India (data.gov.in){updated ? ` · Updated ${updated}` : ""}.</p>
      </div>

      <div className="mx-card">
        <h2>My Buyer Offers</h2>
        <div className="mx-two">
          <Input label="Buyer / Market" value={form.buyer || ""} onChange={(v) => setForm({ ...form, buyer: v })} />
          <Input label="Offered price (₹ per quintal)" type="number" value={form.price || ""} onChange={(v) => setForm({ ...form, price: v })} />
        </div>
        <button className="mx-btn" onClick={() => {
          if (!form.buyer || !form.price || Number(form.price) <= 0) return notify("Enter buyer and a valid price");
          setOffers((old) => [{ id: Date.now(), buyer: form.buyer, price: Number(form.price), date: new Date().toISOString().slice(0, 10) }, ...old]);
          setForm({ buyer: "", price: "" });
          notify("Buyer offer saved");
        }}><Plus /> Save Offer</button>
        <div className="mx-rows" style={{ marginTop: 10 }}>
          {offers.map((o) => (
            <div className="mx-row" key={o.id}>
              <span className="mx-row-main"><b>{o.buyer}</b><small>{o.date}</small></span>
              <span className="mx-row-end">₹{o.price.toLocaleString("en-IN")}<small>/ quintal</small></span>
              <button className="mx-icon-btn del" onClick={() => setOffers((old) => old.filter((x) => x.id !== o.id))} aria-label="Delete offer"><Trash2 size={17} /></button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
