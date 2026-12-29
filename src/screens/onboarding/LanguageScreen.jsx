import React from "react";
import { setLanguage, useT, LANGS } from "../../i18n.js";
import { AuthShell } from "../../utils.jsx";

export default function LanguageScreen({ screen, setScreen, lang, setLang, Header, Footer }) {
  const t = useT();
  return (
    <div className="mx-onboarding">
      <AuthShell
      HeaderComponent={Header}
FooterComponent={Footer}
backable={screen !== "welcome"}
        title={t("Select Language")}
        sub="భాష · भाषा · மொழி · ಭಾಷೆ · ഭാഷ · ভাষা"
        button={t("Continue")}
        action={() => setScreen("register")}
      >
        <div className="mp-choice-list">
          {LANGS.map(({ native: x }) => (
            <button
              className={lang === x ? "selected" : ""}
              onClick={() => { setLang(x); setLanguage(x); }}
              key={x}
            >
              {x}
              <span>{lang === x ? "✓" : "○"}</span>
            </button>
          ))}
        </div>
      </AuthShell>
    </div>
  );
}
