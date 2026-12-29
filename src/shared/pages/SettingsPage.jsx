import React from "react";
import {
  ArrowLeft,
  ShieldCheck,
  Save,
  Settings,
} from "lucide-react";
import { Select, Button } from "../../components/FormControls.jsx";

export default function SettingsPage({ settings, setSettings, notify, go }) {
  return (
    <section className="mp-card mp-content-card">
      <h1>
        <Settings /> Profile Settings
      </h1>
      <p>Manage your app preferences on this device.</p>
      <Select
        label="Preferred Language"
        value={settings.language}
        onChange={(v) => setSettings((old) => ({ ...old, language: v }))}
        options={["తెలుగు", "English"]}
      />
      <Select
        label="Land Measurement Unit"
        value={settings.units}
        onChange={(v) => setSettings((old) => ({ ...old, units: v }))}
        options={["Acres", "Hectares", "Cents"]}
      />
      <Select
        label="Appearance"
        value={settings.theme}
        onChange={(v) => setSettings((old) => ({ ...old, theme: v }))}
        options={["Light", "Dark"]}
      />
      <label className="mp-task">
        <input
          type="checkbox"
          checked={settings.notifications}
          onChange={(e) =>
            setSettings((old) => ({
              ...old,
              notifications: e.target.checked,
            }))
          }
        />{" "}
        Enable reminder notifications (demo preference)
      </label>
      <Button
        onClick={() => {
          localStorage.setItem("mp_settings", JSON.stringify(settings));
          notify("Settings saved on this device");
        }}
      >
        <Save /> Save Settings
      </Button>
      <div className="mp-auth-note">
        <ShieldCheck /> Demo settings are saved only in this browser.
        Language and theme preferences are stored; full translation/theme
        switching can be connected in a later pass.
      </div>
      <Button secondary onClick={() => go("profile")}>
        <ArrowLeft /> Back to Profile
      </Button>
    </section>
  );
}
