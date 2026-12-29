import React from "react";
import { cropCatalog } from "../../data/manaPolamData.js";
import { AuthShell } from "../../utils.jsx";

export default function SelectCropScreen({ screen, setScreen, farmer, setCrop, setF, Header, Footer }) {
  return (
    <div className="mx-onboarding">
      <AuthShell
      HeaderComponent={Header}
FooterComponent={Footer}
backable={screen !== "welcome"}
        title="Select Crop"
        sub="మీరు సాగు చేయాలనుకుంటున్న పంటను ఎంచుకోండి"
        button="Next"
        action={() => setScreen("cropDetails")}
      >
        <div className="mp-crop-picker">
          {cropCatalog.map((c) => (
            <button
              key={c.name}
              className={farmer.crop === c.name ? "selected" : ""}
              onClick={() => {
                setF("crop", c.name);
                setCrop(c);
              }}
            >
              <b>{c.emoji}</b>
              <span>{c.name}</span>
              <small>{c.te}</small>
            </button>
          ))}
        </div>
      </AuthShell>
    </div>
  );
}
