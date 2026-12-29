import { useEffect, useState } from "react";

const STORAGE_KEY = "manapolam_farms";

/**
 * One shared list of farms for the whole app.
 * Call it ONCE in your top-level component (ManaPolam.jsx) and pass
 * `farms` / `setFarms` down to My Farms and the Dashboard.
 * Farms are also saved in the browser, so they are still there after a refresh.
 */
export default function useFarms() {
  const [farms, setFarms] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(farms));
    } catch {
      /* storage unavailable: farms still work for this session */
    }
  }, [farms]);

  return [farms, setFarms];
}
