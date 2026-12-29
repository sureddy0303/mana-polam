import React from "react";
import {
  Check,
} from "lucide-react";
import { AuthShell } from "../../utils.jsx";

export default function LevelScreen({ screen, setScreen, level, setLevel, setF, Header, Footer }) {
  return (
    <div className="mx-onboarding">
      <AuthShell
      HeaderComponent={Header}
FooterComponent={Footer}
backable={screen !== "welcome"}
        title="Choose Your Farming Level"
        sub="మీ అనుభవానికి సరిపోయే విధానాన్ని ఎంచుకోండి"
        button="Continue"
        action={() => setScreen("farm")}
      >
        <div className="mp-level-choices">
          {[
            [
              "beginner",
              "🌱",
              "Beginner",
              "Simple explanations, pictures and step-by-step guidance.",
            ],
            [
              "intermediate",
              "🧑🏽‍🌾",
              "Intermediate",
              "Detailed crop planning, records and schedules.",
            ],
            [
              "expert",
              "🧑🏽‍🔬",
              "Expert",
              "Advanced analytics, technical details and reports.",
            ],
          ].map(([id, emoji, name, desc]) => (
            <button
              key={id}
              className={level === id ? "selected" : ""}
              onClick={() => {
                setLevel(id);
                setF("level", id);
              }}
            >
              <b>
                {emoji} {name}
              </b>
              <span>{desc}</span>
              {level === id && <Check />}
            </button>
          ))}
        </div>
      </AuthShell>
    </div>
  );
}
