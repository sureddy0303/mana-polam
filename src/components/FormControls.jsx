import React from "react";

export const Field = ({ label, children }) => (
  <label className="mp-field">
    <span>{label}</span>
    {children}
  </label>
);
export const Select = ({ label, value, onChange, options }) => (
  <Field label={label}>
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  </Field>
);
export const Button = ({ children, onClick, secondary = false }) => (
  <button
    className={secondary ? "mp-secondary" : "mp-primary"}
    onClick={onClick}
  >
    {children}
  </button>
);
