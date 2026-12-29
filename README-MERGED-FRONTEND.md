# Mana Polam AgriVision – merged frontend

This folder merges the two uploaded frontend projects. The onboarding-first app from the second archive is the active entry point, while the first archive's project documentation and redesign reference assets are retained.

## Run on Windows
Open PowerShell in this folder and run:
```powershell
npm install
npm run dev
```
Open the Vite URL printed in the terminal.

## Main journey
Welcome → Language → Register / Login → Learning Level → Add Farm → Irrigation & Water → Select Crop → Crop Details → Farmer Dashboard.

### Demo registration
- Enter a name.
- Enter a 10-digit mobile number.
- Enter a password with at least 6 characters.
- Register, select a learning level, complete farm/crop setup.
- Sign out and use the same mobile/password to test Login.

The mobile validation has been corrected to accept exactly 10 digits.

## Available app pages
Dashboard, Crop Planner, Crop Journey, Calendar, Expenses & Finance, Irrigation & Water, Pest & Disease, Market Offers, Profit & Loss, Harvest & Selling, My Farm, Learning Centre, Farmer Profile, Profile Settings, Inventory, Government Schemes, Community, Help & Support, More.

## Local demo behavior
Farm profile, crop stage progress, tasks, expenses, harvest, sales, inventory, buyer offers and preferences are stored in the browser's localStorage. This is a frontend demo, not secure authentication or shared database persistence.

## Important not connected yet
Real backend authentication/database, live weather and mandi prices, AI image diagnosis, external AI assistant, OTP, push/SMS notifications, government scheme APIs and buyer integrations need backend/services. Crop stage content is an educational scaffold; verify exact input and crop protection recommendations with local KVK / State Agricultural University guidance.

## Validation
The main ManaPolam.jsx file passed a JSX syntax transpilation check. A full `npm install` / Vite production build could not be completed in this environment because package installation was interrupted. Run the commands above locally and report any terminal error for follow-up.
