import React from "react";
import { Field, Button } from "../../components/FormControls.jsx";

export default function HealthPage({ notify }) {
  return (
    <section className="mp-card mp-content-card">
      <h1>Pest & Disease Help</h1>
      <div className="mp-guide-hero">
        <span>🐛</span>
        <div>
          <b>Inspect before treating</b>
          <p>
            Observe symptoms and consult a local agriculture expert for
            confirmation.
          </p>
        </div>
      </div>
      {[
        "Leaf spots or blight",
        "Fruit / boll damage",
        "Yellowing or wilting",
        "Insect presence",
      ].map((x) => (
        <label className="mp-task" key={x}>
          <input type="checkbox" />
          {x}
        </label>
      ))}
      <Field label="Add a crop photo (preview only)">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file)
              notify(
                `Selected ${file.name}. AI diagnosis is not connected in demo mode.`,
              );
          }}
        />
      </Field>
      <Button
        onClick={() =>
          notify(
            "Save your observations and show them to a KVK officer for confirmation",
          )
        }
      >
        Save observations
      </Button>
    </section>
  );
}
