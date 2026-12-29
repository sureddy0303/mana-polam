import React, { useState } from "react";
import { UserRound, MapPin, Languages, GraduationCap, SlidersHorizontal, CircleHelp, LogOut, ChevronRight, Save } from "lucide-react";
import { Select } from "../../components/FormControls.jsx";
import { Input } from "../../utils.jsx";

export default function ProfilePage({ farmer, level, setLevel, notify, setF, go, settings, logout }) {
  const [edit, setEdit] = useState(false);
  const rows = [
    ["My Profile", UserRound, "", () => setEdit((v) => !v)],
    ["Location & Addresses", MapPin, farmer.location, () => setEdit(true)],
    ["Language", Languages, settings?.language, () => go("settings")],
    ["Experience Level", GraduationCap, level, () => setEdit(true)],
    ["Units & Preferences", SlidersHorizontal, settings?.units, () => go("settings")],
    ["Help & Support", CircleHelp, "", () => go("contact")],
  ];
  return (
    <>
      <div className="mx-page-head"><div><h1>Profile & Settings</h1></div></div>
      <div className="mx-card mx-profile-head">
        <span className="mx-avatar lg">{(farmer.name || "F")[0].toUpperCase()}</span>
        <div>
          <h2>{farmer.name} Farmer</h2>
          <p>{farmer.email || "No email added"}</p>
          <p>+91 {farmer.phone}</p>
        </div>
      </div>
      <div className="mx-card" style={{ padding: 6 }}>
        {rows.map(([l, Icon, val, fn]) => (
          <button key={l} className="mx-row mx-row-btn" onClick={fn}>
            <span className="mx-row-ic"><Icon size={19} /></span>
            <span className="mx-row-main"><b>{l}</b></span>
            {val && <span className="mx-val">{val}</span>}
            <ChevronRight size={18} />
          </button>
        ))}
        <button className="mx-row mx-row-btn logout" onClick={logout}>
          <span className="mx-row-ic"><LogOut size={19} /></span>
          <span className="mx-row-main"><b>Logout</b></span>
        </button>
      </div>
      {edit && (
        <div className="mx-card">
          <h2>Edit profile</h2>
          <Input label="Full Name" value={farmer.name} onChange={(v) => setF("name", v)} />
          <Input label="Mobile" value={farmer.phone} onChange={(v) => setF("phone", v)} />
          <Input label="Email" value={farmer.email || ""} onChange={(v) => setF("email", v)} />
          <Input label="Village / Location" value={farmer.location} onChange={(v) => setF("location", v)} />
          <Select label="Experience level" value={level} onChange={(v) => { setLevel(v); setF("level", v); }} options={["beginner", "intermediate", "expert"]} />
          <button className="mx-btn" onClick={() => { localStorage.setItem("mp_farmer", JSON.stringify({ ...farmer, level })); notify("Profile saved on this device"); setEdit(false); }}><Save /> Save Profile</button>
        </div>
      )}
    </>
  );
}
