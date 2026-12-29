export const todayStr = () => new Date().toISOString().slice(0, 10);
export const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
export const rupee = (n) => `₹${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;
export const firstName = (farmer) => (farmer?.name || "Farmer").split(" ")[0];

/* Crops from every farm, with the farm name attached */
export const allCrops = (farms = []) =>
  farms.flatMap((f) => (f.crops || []).map((c) => ({ ...c, farm: f.farm })));

export const isOverdue = (t) => !t.done && t.due && t.due < todayStr();
