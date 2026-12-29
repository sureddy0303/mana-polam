import React from "react";
import { Select } from "../../components/FormControls.jsx";
import { Input, AuthShell } from "../../utils.jsx";

export default function FarmScreen({ screen, setScreen, farmer, setF, Header, Footer }) {
  return (
    <div className="mx-onboarding">
      <AuthShell
      HeaderComponent={Header}
FooterComponent={Footer}
backable={screen !== "welcome"}
        title="Add Your Farm"
        sub="మీ పొలం వివరాలు నమోదు చేయండి"
        button="Next"
        action={() => setScreen("irrigation")}
      >
        <Input
          label="Farm Name"
          value={farmer.farm}
          onChange={(v) => setF("farm", v)}
        />
        <Input
          label="Location / Village, District"
          value={farmer.location}
          onChange={(v) => setF("location", v)}
        />
        <Input
          label="Total Land (Acres)"
          value={farmer.area}
          onChange={(v) => setF("area", v)}
        />
        <Select
          label="Soil Type"
          value={farmer.soil}
          onChange={(v) => setF("soil", v)}
          options={[
            "Red Soil",
            "Black Soil",
            "Sandy Soil",
            "Clay Soil",
            "Loamy Soil",
          ]}
        />
      </AuthShell>
    </div>
  );
}
