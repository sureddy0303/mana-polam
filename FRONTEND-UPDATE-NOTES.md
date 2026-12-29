# Mana Polam frontend update

## What changed
- Added an **All Farm Features** page accessible from the workspace sidebar for beginner, intermediate and expert users.
- Added a searchable catalogue containing the 102 selected feature areas, grouped into nine practical sections.
- Added working local frontend calculators for seed/fertilizer/pesticide dose estimates, expected yield, crop spacing, water requirement, cultivation profit/loss, transport, subsidy and loan repayment.
- Added local-browser saved features, reminders, language preference and a crop image file picker preview.
- Kept the existing Mana Polam components, layout shell, CSS theme and colour palette. No backend or API integration was added.
- Added a Profile shortcut in the top bar and mobile bottom navigation. Removed the mobile bottom-nav “More” button; all navigation remains available in the left sidebar.

## Demo / integration boundaries
Weather, mandi prices, AI diagnosis/advice, satellite imagery, voice services, scheme status and external directories are frontend placeholders until their respective providers/backend are connected. Calculator outputs are estimates and should be checked against product labels and local agricultural guidance. Local records remain in this browser's localStorage.

## Run locally
1. Open this folder in a terminal.
2. Run `npm install`.
3. Run `npm run dev`.

The uploaded archive contained a `node_modules` directory installed for Windows. It is intentionally excluded from the updated ZIP; install dependencies on your machine using the included package-lock.json.
