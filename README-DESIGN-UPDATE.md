# Mana Polam – reference design frontend update

The app entry now renders the mobile-first Mana Polam experience in `src/ManaPolam.jsx` with styles in `src/mana-polam.css`.

## Included in this frontend prototype
- Farmer home dashboard with farm profile, crop card, stage progress, weather/water/crop-health/investment stats, task checkboxes, feature shortcuts, estimated outlook and AI assistant entry.
- Chilli farming journey with Overview / Stages / Calendar / Expenses tabs, 13 stages, stage selection, completion toggles, Guide / Activities / Inputs / Costs sub-tabs and a searchable stage list.
- Calendar and Finance views, About/Services/Quick Links/Contact/Legal/Social footer view.
- Beginner / Intermediate / Expert mode selector in the profile menu.
- Responsive desktop layout and fixed five-item mobile bottom navigation.

## Important prototype notes
- This is frontend-only. State is held in React component state and resets on refresh; no API or database is connected.
- The farm profile, weather, crop-health, financial estimates and sample crop details are illustrative demo content, not verified live farm data or agronomic advice.
- Some secondary actions deliberately show a “coming soon” message. Live weather, real market prices, AI diagnosis, authentication, server persistence, validated regional crop schedules and production integrations are not implemented here.
- Install dependencies and run `npm run dev` to preview. Run `npm run build` locally to verify the build; dependency installation could not be completed in this environment due to timeout.
