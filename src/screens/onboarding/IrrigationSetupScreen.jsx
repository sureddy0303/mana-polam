import React from "react";
import { Select } from "../../components/FormControls.jsx";
import { Input, AuthShell } from "../../utils.jsx";

export default function IrrigationSetupScreen({ screen, setScreen, farmer, setF, Header, Footer }) {
  return (
    <div className="mx-onboarding">
      <AuthShell
      HeaderComponent={Header}
FooterComponent={Footer}
backable={screen !== "welcome"}
        title="Irrigation & Water Details"
        sub="నీటి వనరులు మరియు సాగు విధానం"
        button="Save & Continue"
        action={() => setScreen("selectCrop")}
      >
        <Select
          label="Irrigation Method"
          value={farmer.irrigation}
          onChange={(v) => setF("irrigation", v)}
          options={["Drip", "Flood", "Sprinkler", "Furrow", "Rainfed"]}
        />
        <Select
          label="Water Source"
          value={farmer.water}
          onChange={(v) => setF("water", v)}
          options={[
            "Borewell",
            "Open well",
            "Canal",
            "River",
            "Farm pond",
            "Rainwater",
          ]}
        />
        <Select
          label="Water Availability"
          value={farmer.availability}
          onChange={(v) => setF("availability", v)}
          options={["Regular", "Limited", "Seasonal", "Uncertain"]}
        />
        <Input
          label="Irrigated Area (Acres)"
          value={farmer.irrigated || farmer.area}
          onChange={(v) => setF("irrigated", v)}
        />
      </AuthShell>
    </div>
  );
}
