# Mana Polam — Dashboard Redesign

This update redesigns the three authenticated dashboard experiences with different information architecture and layouts, not only different colours.

## Beginner — Guided Farm Journey
- Large agricultural photo hero and welcome/learning call to action.
- Four-step farm setup journey.
- Visual task progress and farmer tip.
- Task checklist and quick actions.

## Intermediate — Farm Operations Control Room
- Four operational KPI cards.
- Crop monitoring board with crop stage and farm association.
- Weather and market side panels.
- Work planner and farm operation shortcuts.

## Expert — Farm Intelligence Command Center
- Dark executive command header and KPI console.
- Farm portfolio snapshot with record-based visual summary.
- Decision-support review panel.
- Dedicated crop health, market, analytics and AI assistant modules.

## Kept intact
- Existing feature pages and route definitions.
- Existing API calls and data loading for farms, crops, tasks, expenses and inventory.
- Existing login/session and dashboard-level selection.
- Added a shared Back control to the authenticated workspace header.

## Run
1. Extract the ZIP.
2. Open a terminal in the `frontend` folder.
3. Run `npm install`.
4. Run `npm run dev`.

The photo backgrounds use Unsplash URLs and need an internet connection. Dashboard data panels use the existing backend data; empty states are shown where records have not been added.

## Validation
JSX/JavaScript source was parsed with the locally available TypeScript compiler. Relative imports and CSS brace balance were checked. A Vite production build could not be run here because the npm dependency cache is incomplete; run `npm install` before building locally.
