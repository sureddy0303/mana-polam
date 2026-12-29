# Final combined version

Base: `mana-polam-frontend-merged.zip` — the most complete build. It already contains everything in
`restyled` (mockup theme, new Header/Footer, live Weather, Organic Farming, Community, crop-per-farm data)
PLUS the three level workspaces (level-specific sidebar, bottom bar, dashboards, themes, page guard).
`_1` and `updated` were older bases; every file in them is covered by this version.

Added on top:
- Lazy-loaded pages (smaller first load) and a vendor chunk split in `vite.config.js`.
- localStorage saves only the value that changed (11 separate saves instead of rewriting everything).
- Crop Journey hides "Open inventory / expense tracker" buttons when the level can't open them.
- Removed ~75 unused duplicate files (old per-level router pages, LegacyApp, LevelShell, 3 identical 1,700-line CSS copies). None were imported by the app.
- Explicit `.jsx` import for Sidebar; `.git` and bundled Windows `node_modules` excluded.

Where to edit levels: `src/levels/levelConfig.js` (pages per level), `src/dashboards/*` (three home pages), `src/levels-theme.css` (level colours).

Before going live:
1. `npm install` then `npm run build` and click through all three levels (I could not run the build here).
2. Set `VITE_DATA_GOV_API_KEY` (live mandi prices) and, if using the backend, `VITE_API_BASE_URL`. Without the key, prices show labelled sample data.
3. Data is stored in each user's browser (localStorage); there is no server-side account data in the running app.
