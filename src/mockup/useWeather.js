import { useEffect, useState } from "react";

/* Current weather via Open-Meteo (free, no key). Returns null while loading or offline. */
export default function useWeather(location = "") {
  const [data, setData] = useState(null);
  useEffect(() => {
    let live = true;
    const parts = String(location).split(",").map((p) => p.trim()).filter(Boolean);
    (async () => {
      try {
        let place = null;
        for (const q of parts.length ? parts : ["Hyderabad"]) {
          const g = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&format=json`)).json();
          if (g.results?.[0]) { place = g.results[0]; break; }
        }
        if (!place) return;
        const w = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`)).json();
        if (live && w.current) setData({ place: place.name, ...w.current });
      } catch {
        /* offline: leave null */
      }
    })();
    return () => { live = false; };
  }, [location]);
  return data;
}
export const weatherLabel = (code) => {
  if (code == null) return "";
  if (code === 0) return "Clear sky";
  if (code <= 2) return "Partly cloudy";
  if (code === 3) return "Overcast";
  if (code === 45 || code === 48) return "Fog";
  if (code >= 51 && code <= 67) return "Rain";
  if (code >= 80 && code <= 82) return "Rain showers";
  if (code >= 95) return "Thunderstorm";
  return "Cloudy";
};
