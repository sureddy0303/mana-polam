# Mockup theme update ("Complete Flow – Mana Polam")

All screens now follow the 18-screen mockup: light landscape background, dark-green sidebar (desktop),
white rounded cards, green pill buttons, bottom navigation (mobile).

## What changed
- `src/mockup-theme.css` – the whole theme (imported last, also restyles the older pages).
- New shell: `components/Sidebar.jsx`, `Header.jsx` (search + bell + avatar), `Footer.jsx` (feature banner).
- Screens: Welcome, Register (name, mobile, email, village, password, confirm), Login (mobile **or** email, forgot password),
  onboarding steps, Dashboard, My Farms -> Farm Details & Crops -> Crop Details, Crop Guide, Weather (live Open-Meteo),
  Mandi Prices, Tasks (Upcoming/Overdue/Completed, due date + priority), Expenses, Harvest & Sales, Profit & Loss (crop-wise),
  Organic Farming (new), Expert Support & Community (new), Profile & Settings.
- Farms now hold crops (`farm.crops`). Expenses, harvest and sales can be tagged with a crop.
- Images: `public/images/ui/` (logo + landscape SVG, no internet needed).

## Mandi prices
Set `VITE_DATA_GOV_API_KEY` in `.env` for live data.gov.in prices. Without it the page shows rows clearly labelled **Sample**.

## Run
`npm install` then `npm run dev` (node_modules in the original zip were Windows-only builds).
