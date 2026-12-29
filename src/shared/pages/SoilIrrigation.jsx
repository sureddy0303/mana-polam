import React from "react";
import { Select, Button } from "../../components/FormControls.jsx";
import { Input } from "../../utils.jsx";

export default function SoilIrrigation({ farmer, notify, setF }) {
  return (
    <section className="mp-card mp-content-card">
      <h1>Irrigation & Water</h1>
      <Select
        label="Method"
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
        label="Availability"
        value={farmer.availability}
        onChange={(v) => setF("availability", v)}
        options={["Regular", "Limited", "Seasonal", "Uncertain"]}
      />
      <Input
        label="Irrigated Area (Acres)"
        value={farmer.irrigated || farmer.area}
        onChange={(v) => setF("irrigated", v)}
      />
      <Button onClick={() => notify("Water profile saved")}>
        Save Water Profile
      </Button>
      <p className="mp-note">
        Irrigation timing and quantity depend on crop stage, soil, weather
        and local water conditions.
      </p>
    </section>
  );
}
