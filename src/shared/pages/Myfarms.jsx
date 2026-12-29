import React, { useMemo, useState } from "react";
import {
  Plus,
  ChevronRight,
  ChevronLeft,
  Pencil,
  Trash2,
  X,
  Save,
  MapPin,
  Sprout,
} from "lucide-react";
import CropThumb from "../../mockup/CropThumb.jsx";
import { cropCatalog } from "../../data/manaPolamData.js";

const soilOptions = ["Red Soil", "Black Soil", "Sandy Soil", "Clay Soil", "Loamy Soil"];
const irrigationOptions = ["Drip", "Flood", "Sprinkler", "Furrow", "Rainfed"];
const waterOptions = ["Borewell", "Open well", "Canal", "River", "Farm pond", "Rainwater"];
export const growthStages = ["Sowing", "Germination", "Vegetative", "Flowering", "Fruiting", "Maturity", "Harvest"];

const blankFarm = { farm: "", location: "", area: "", soil: "Red Soil", irrigation: "Drip", water: "Borewell" };
const blankCrop = { name: cropCatalog[0].name, variety: "", area: "", sowing: "", expected: "", stage: "Sowing", status: "Healthy", notes: "" };
const uid = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";
const cultivated = (farm) => (farm.crops || []).reduce((a, c) => a + (Number(c.area) || 0), 0);

function Modal({ title, onClose, children }) {
  return (
    <div className="mp-modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="mp-modal" role="dialog" aria-modal="true">
        <button type="button" className="mp-modal-close" onClick={onClose} aria-label="Close">
          <X />
        </button>
        <h2>{title}</h2>
        {children}
      </section>
    </div>
  );
}
const F = ({ label, children }) => (
  <label className="mp-field">
    <span>{label}</span>
    {children}
  </label>
);
const Sel = ({ value, onChange, options }) => (
  <select value={value} onChange={(e) => onChange(e.target.value)}>
    {options.map((o) => (
      <option key={o}>{o}</option>
    ))}
  </select>
);

export default function MyFarms({ farms = [], setFarms, notify = () => {}, openCropId, setOpenCropId }) {
  const [view, setView] = useState({ name: "list" }); // list | farm | crop
  const [tab, setTab] = useState("Crops");
  const [cropTab, setCropTab] = useState("Overview");
  const [farmForm, setFarmForm] = useState(null); // {id?, ...fields}
  const [cropForm, setCropForm] = useState(null);
  const farm = farms.find((f) => f.id === view.farmId);
  const crop = farm?.crops?.find((c) => c.id === view.cropId);

  const totalCrops = useMemo(() => farms.reduce((a, f) => a + (f.crops?.length || 0), 0), [farms]);

  const saveFarm = (e) => {
    e.preventDefault();
    const area = Number(farmForm.area);
    if (!farmForm.farm.trim()) return notify("Please enter the farm name.");
    if (!farmForm.location.trim()) return notify("Please enter the farm location.");
    if (!Number.isFinite(area) || area <= 0) return notify("Enter a valid land area greater than zero.");
    const details = { ...farmForm, farm: farmForm.farm.trim(), location: farmForm.location.trim(), area };
    if (farmForm.id) {
      setFarms((cur) => cur.map((f) => (f.id === farmForm.id ? { ...f, ...details } : f)));
      notify("Farm details updated.");
    } else {
      setFarms((cur) => [...cur, { ...details, id: uid(), status: "Active", crops: [], createdAt: new Date().toISOString() }]);
      notify("New farm added.");
    }
    setFarmForm(null);
  };
  const deleteFarm = (id) => {
    if (!window.confirm("Delete this farm and its crops?")) return;
    setFarms((cur) => cur.filter((f) => f.id !== id));
    setView({ name: "list" });
    notify("Farm deleted.");
  };
  const saveCrop = (e) => {
    e.preventDefault();
    const area = Number(cropForm.area);
    if (!Number.isFinite(area) || area <= 0) return notify("Enter the crop area in acres.");
    const rest = farm.crops.filter((c) => c.id !== cropForm.id).reduce((a, c) => a + (Number(c.area) || 0), 0);
    if (rest + area > Number(farm.area) + 1e-9)
      return notify(`Cultivated area cannot exceed the farm area (${farm.area} acres).`);
    const data = { ...cropForm, area };
    setFarms((cur) =>
      cur.map((f) =>
        f.id !== farm.id
          ? f
          : {
              ...f,
              crops: cropForm.id
                ? f.crops.map((c) => (c.id === cropForm.id ? data : c))
                : [...(f.crops || []), { ...data, id: uid() }],
            },
      ),
    );
    notify(cropForm.id ? "Crop updated." : "Crop added.");
    setCropForm(null);
  };
  const deleteCrop = () => {
    if (!window.confirm(`Delete ${crop.name}?`)) return;
    setFarms((cur) => cur.map((f) => (f.id === farm.id ? { ...f, crops: f.crops.filter((c) => c.id !== crop.id) } : f)));
    setView({ name: "farm", farmId: farm.id });
    notify("Crop deleted.");
  };

  const farmModal = farmForm && (
    <Modal title={farmForm.id ? "Edit Farm" : "Add Farm"} onClose={() => setFarmForm(null)}>
      <form onSubmit={saveFarm}>
        <F label="Farm name">
          <input value={farmForm.farm} onChange={(e) => setFarmForm({ ...farmForm, farm: e.target.value })} placeholder="e.g. Lakshmi Farm" />
        </F>
        <F label="Location (village, district)">
          <input value={farmForm.location} onChange={(e) => setFarmForm({ ...farmForm, location: e.target.value })} placeholder="Nalgonda, Telangana" />
        </F>
        <F label="Total area (acres)">
          <input type="number" step="0.1" min="0" value={farmForm.area} onChange={(e) => setFarmForm({ ...farmForm, area: e.target.value })} />
        </F>
        <div className="mx-two">
          <F label="Soil type"><Sel value={farmForm.soil} onChange={(v) => setFarmForm({ ...farmForm, soil: v })} options={soilOptions} /></F>
          <F label="Irrigation"><Sel value={farmForm.irrigation} onChange={(v) => setFarmForm({ ...farmForm, irrigation: v })} options={irrigationOptions} /></F>
        </div>
        <F label="Water source"><Sel value={farmForm.water} onChange={(v) => setFarmForm({ ...farmForm, water: v })} options={waterOptions} /></F>
        <button className="mx-btn block" type="submit"><Save /> Save Farm</button>
      </form>
    </Modal>
  );
  const cropModal = cropForm && (
    <Modal title={cropForm.id ? "Edit Crop" : "Add Crop"} onClose={() => setCropForm(null)}>
      <form onSubmit={saveCrop}>
        <F label="Crop">
          <Sel value={cropForm.name} onChange={(v) => setCropForm({ ...cropForm, name: v })} options={cropCatalog.map((c) => c.name)} />
        </F>
        <div className="mx-two">
          <F label="Variety"><input value={cropForm.variety} onChange={(e) => setCropForm({ ...cropForm, variety: e.target.value })} placeholder="e.g. Bt Cotton" /></F>
          <F label="Area (acres)"><input type="number" step="0.1" min="0" value={cropForm.area} onChange={(e) => setCropForm({ ...cropForm, area: e.target.value })} /></F>
        </div>
        <div className="mx-two">
          <F label="Sowing date"><input type="date" value={cropForm.sowing} onChange={(e) => setCropForm({ ...cropForm, sowing: e.target.value })} /></F>
          <F label="Expected harvest"><input type="date" value={cropForm.expected} onChange={(e) => setCropForm({ ...cropForm, expected: e.target.value })} /></F>
        </div>
        <div className="mx-two">
          <F label="Growth stage"><Sel value={cropForm.stage} onChange={(v) => setCropForm({ ...cropForm, stage: v })} options={growthStages} /></F>
          <F label="Status"><Sel value={cropForm.status} onChange={(v) => setCropForm({ ...cropForm, status: v })} options={["Healthy", "Needs attention", "Harvested"]} /></F>
        </div>
        <F label="Notes"><textarea rows="2" value={cropForm.notes} onChange={(e) => setCropForm({ ...cropForm, notes: e.target.value })} /></F>
        <button className="mx-btn block" type="submit"><Save /> Save Crop</button>
      </form>
    </Modal>
  );

  /* ------------ crop details ------------ */
  if (view.name === "crop" && farm && crop) {
    const emoji = cropCatalog.find((c) => c.name === crop.name)?.emoji;
    return (
      <>
        <button className="mx-back" onClick={() => setView({ name: "farm", farmId: farm.id })}><ChevronLeft size={18} /> {farm.farm}</button>
        <div className="mx-card mx-crop-hero">
          <CropThumb name={crop.name} size={76} emoji={emoji} />
          <div>
            <h1>{crop.name}</h1>
            <p>{farm.farm} · {crop.area} acres</p>
            <span className={`mx-pill ${crop.status === "Healthy" ? "" : crop.status === "Harvested" ? "blue" : "gold"}`}>{crop.status}</span>
          </div>
        </div>
        <div className="mx-tabs">
          {["Overview", "Tasks", "Expenses", "Harvest"].map((t) => (
            <button key={t} className={cropTab === t ? "active" : ""} onClick={() => setCropTab(t)}>{t}</button>
          ))}
        </div>
        {cropTab === "Overview" ? (
          <div className="mx-card">
            <dl className="mx-dl">
              <div><dt>Variety</dt><dd>{crop.variety || "—"}</dd></div>
              <div><dt>Cultivated area</dt><dd>{crop.area} acres</dd></div>
              <div><dt>Sowing date</dt><dd>{fmtDate(crop.sowing)}</dd></div>
              <div><dt>Expected harvest</dt><dd>{fmtDate(crop.expected)}</dd></div>
              <div><dt>Growth stage</dt><dd>{crop.stage}</dd></div>
              <div><dt>Status</dt><dd>{crop.status}</dd></div>
            </dl>
            {crop.notes && <p className="mx-notes"><b>Notes</b><br />{crop.notes}</p>}
            <div className="mx-actions">
              <button className="mx-btn" onClick={() => setCropForm({ ...crop })}><Pencil /> Edit</button>
              <button className="mx-btn danger" onClick={deleteCrop}><Trash2 /> Delete</button>
            </div>
          </div>
        ) : (
          <div className="mx-card">
            <p className="mx-empty">
              {cropTab} for {crop.name} are recorded on the <b>{cropTab === "Tasks" ? "Tasks" : cropTab === "Expenses" ? "Expenses" : "Harvest"}</b> page. Pick “{crop.name}” as the crop when adding a record.
            </p>
          </div>
        )}
        {cropModal}
      </>
    );
  }

  /* ------------ farm details ------------ */
  if (view.name === "farm" && farm) {
    const used = cultivated(farm);
    return (
      <>
        <button className="mx-back" onClick={() => setView({ name: "list" })}><ChevronLeft size={18} /> My Farms</button>
        <div className="mx-card">
          <div className="mx-card-head">
            <div>
              <h1 className="mx-h1">{farm.farm}</h1>
              <p className="mx-sub"><MapPin size={14} /> {farm.location}</p>
            </div>
            <span className="mx-pill">{farm.status || "Active"}</span>
          </div>
          <div className="mx-two">
            <div className="mx-big"><small>Total Area</small><b>{farm.area} acres</b></div>
            <div className="mx-big"><small>Cultivated Area</small><b>{used} acres</b></div>
          </div>
        </div>
        <div className="mx-tabs">
          {["Crops", "Details"].map((t) => (
            <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        {tab === "Crops" ? (
          <div className="mx-card">
            {(farm.crops || []).length === 0 && <p className="mx-empty">No crops yet. Add your first crop to this farm.</p>}
            <div className="mx-rows">
              {(farm.crops || []).map((c) => (
                <button key={c.id} className="mx-row mx-row-btn" onClick={() => { setCropTab("Overview"); setView({ name: "crop", farmId: farm.id, cropId: c.id }); }}>
                  <CropThumb name={c.name} size={50} emoji={cropCatalog.find((x) => x.name === c.name)?.emoji} />
                  <span className="mx-row-main"><b>{c.name}</b><small>{c.area} acres · Growth Stage: {c.stage}</small></span>
                  <ChevronRight size={18} />
                </button>
              ))}
            </div>
            <button className="mx-btn block" onClick={() => setCropForm({ ...blankCrop })}><Plus /> Add Crop</button>
          </div>
        ) : (
          <div className="mx-card">
            <dl className="mx-dl">
              <div><dt>Soil type</dt><dd>{farm.soil}</dd></div>
              <div><dt>Irrigation</dt><dd>{farm.irrigation}</dd></div>
              <div><dt>Water source</dt><dd>{farm.water}</dd></div>
              <div><dt>Location</dt><dd>{farm.location}</dd></div>
            </dl>
            <div className="mx-actions">
              <button className="mx-btn" onClick={() => setFarmForm({ ...farm })}><Pencil /> Edit farm</button>
              <button className="mx-btn danger" onClick={() => deleteFarm(farm.id)}><Trash2 /> Delete farm</button>
            </div>
          </div>
        )}
        {farmModal}
        {cropModal}
      </>
    );
  }

  /* ------------ list ------------ */
  return (
    <>
      <div className="mx-page-head">
        <div>
          <h1>My Farms</h1>
          <p>{farms.length} farm{farms.length === 1 ? "" : "s"} · {totalCrops} crop{totalCrops === 1 ? "" : "s"}</p>
        </div>
        <button className="mx-btn" onClick={() => setFarmForm({ ...blankFarm })}><Plus /> Add Farm</button>
      </div>
      {farms.length === 0 && <div className="mx-card"><p className="mx-empty">No farms yet. Tap “Add Farm” to register your first farm.</p></div>}
      <div className="mx-farm-grid">
        {farms.map((f) => (
          <button key={f.id} className="mx-farm-card" onClick={() => { setTab("Crops"); setView({ name: "farm", farmId: f.id }); }}>
            <span className="mx-farm-photo" aria-hidden="true"><Sprout size={30} /></span>
            <span className="mx-row-main">
              <b>{f.farm}</b>
              <small>{f.area} acres · {(f.crops || []).length} crop{(f.crops || []).length === 1 ? "" : "s"}</small>
              <small className="loc"><MapPin size={12} /> {f.location}</small>
            </span>
            <ChevronRight size={18} />
          </button>
        ))}
      </div>
      {farmModal}
    </>
  );
}
