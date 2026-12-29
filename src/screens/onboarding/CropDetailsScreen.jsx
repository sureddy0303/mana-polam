import React from "react";
import { Select } from "../../components/FormControls.jsx";
import { Input, AuthShell } from "../../utils.jsx";

export default function CropDetailsScreen({ screen, farmer, setCrop, setF, enterApp, selectedCrop, Header, Footer }) {
  return (
    <div className="mx-onboarding">
      <AuthShell
      HeaderComponent={Header}
FooterComponent={Footer}
backable={screen !== "welcome"}
        title="Crop Details"
        sub="పంట రకం, సీజన్, విస్తీర్ణం నమోదు చేయండి"
        button="Create Crop Plan"
        action={() => {
          setCrop(selectedCrop);
          enterApp();
        }}
      >
        <div className="mp-crop-selected">
          <span>{selectedCrop.emoji}</span>
          <b>{selectedCrop.name}</b>
        </div>
        <Select
          label="Variety"
          value={farmer.variety}
          onChange={(v) => setF("variety", v)}
          options={selectedCrop.varieties}
        />
        <Select
          label="Season"
          value={farmer.season}
          onChange={(v) => setF("season", v)}
          options={selectedCrop.season}
        />
        <Input
          label="Cultivation Area (Acres)"
          value={farmer.cropArea || farmer.area}
          onChange={(v) => setF("cropArea", v)}
        />
        <Input
          label="Sowing / Nursery Date"
          type="date"
          value={farmer.sowing}
          onChange={(v) => setF("sowing", v)}
        />
        <div className="mp-auth-note">
          Crop guidance is educational. Confirm variety and input
          recommendations with your local KVK / agriculture university.
        </div>
      </AuthShell>
    </div>
  );
}
