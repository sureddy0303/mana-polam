import React, { useState } from "react";

const alias = {
  "mirchi (chilli)": "chilli",
  mirchi: "chilli",
  paddy: "rice",
  "red gram": "pigeon_pea",
  "field pea": "pea",
  "sweet orange": "orange",
  beans: "bean",
  tur: "pigeon_pea",
  brinjal: "brinjal",
};
export const cropSlug = (name = "") => {
  const n = name.toLowerCase().trim();
  if (alias[n]) return alias[n];
  return n.replace(/\(.*?\)/g, "").trim().replace(/\s+/g, "_");
};

/* Round crop photo from /images/crops with an emoji fallback */
export default function CropThumb({ name, size = 48, emoji = "🌱", square = false }) {
  const [bad, setBad] = useState(false);
  const style = {
    width: size,
    height: size,
    borderRadius: square ? 14 : "50%",
    objectFit: "cover",
    flexShrink: 0,
  };
  if (bad)
    return (
      <span
        style={{
          ...style,
          display: "grid",
          placeItems: "center",
          background: "#e4f2e1",
          fontSize: size * 0.5,
        }}
      >
        {emoji}
      </span>
    );
  return (
    <img
      src={`/images/crops/${cropSlug(name)}.jpg`}
      alt={name}
      style={style}
      onError={() => setBad(true)}
    />
  );
}
