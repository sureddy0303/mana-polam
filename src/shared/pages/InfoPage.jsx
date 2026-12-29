import React from "react";

export default function InfoPage({ page, titleMap }) {
  return (
    <section className="mp-card mp-content-card">
      <h1>{titleMap[page]}</h1>
      <p>
        {page === "contact"
          ? "Contact support at support@manapolam.in or +91 98765 43210."
          : page === "schemes"
            ? "Scheme eligibility and application status must be checked on official government portals."
            : "Connect with local farmer groups, FPOs and KVK programmes."}
      </p>
    </section>
  );
}
