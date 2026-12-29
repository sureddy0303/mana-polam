# Mana Polam AgriVision – frontend demo

## Run
```bash
npm install
npm run dev
```
Open the Vite URL printed in the terminal.

## First-time flow
Welcome → Select Language → Register → Choose Beginner / Intermediate / Expert → Add Farm → Irrigation & Water → Select Crop → Crop Details → Dashboard.

To test login, register once on the same browser/device, sign out, then log in with the same 10-digit mobile number and password. The demo account and app records are stored in browser localStorage only.

## Implemented frontend interactions
- Welcome, language selection, registration and login screens, with back navigation.
- Registration checks a 10-digit mobile number and a password of at least 6 characters. Login checks the demo account saved in this browser.
- Beginner, Intermediate and Expert dashboard overview panels.
- Farm profile and soil details; irrigation method, water source and availability.
- Crop selection and variety / season / area / sowing-date details.
- Crop journey stage selection, stage tabs, completion / pending toggles and progress.
- Tasks: add and complete tasks.
- Expenses: add and delete expense records.
- Harvest and sales: add harvest and sale records.
- Inventory: add and delete stock records.
- Buyer offers: add and delete offer records.
- Reports: calculate recorded sales minus recorded expenses.
- Crop calendar, learning centre, pest observation screen, assistant guidance fallback, profile, schemes, community, support and More page.
- Back button on workspace pages, onboarding back arrow, footer quick links, fixed mobile bottom navigation.
- Data persists in localStorage on the current browser.

## Demo limitations
This is a frontend-only demo, not a production service:
- Login credentials and farm records are stored locally in the browser. This is not secure authentication, and data does not sync between devices or users.
- Weather, mandi prices, AI diagnosis / AI assistant, OTP, notifications, maps, video lessons, buyer integrations and government scheme APIs are not connected. The assistant gives a clearly labelled general checklist, not an AI-generated diagnosis.
- Crop stages are a planning scaffold. They do not prescribe universal fertilizer, pesticide or irrigation quantities. Confirm crop-specific decisions with local KVK / State Agricultural University recommendations.
- The selected crop photo control only selects a file and shows a local confirmation; no upload or diagnosis service is connected.
- Background farm imagery is loaded from Unsplash and requires internet access.

## Validation status
The main React JSX source passed a TypeScript JSX syntax-transpilation check. A full Vite production build could not be verified in this environment because dependency installation timed out and the Vite executable is unavailable. Run `npm install` locally before building.
