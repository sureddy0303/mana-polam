# Mana Polam - merged build (restyled UI + three level workspaces)

This build merges the two uploads:
- `mana-polam-frontend-restyled.zip` -> used as the base (mockup theme, new Header/Footer, Weather, Organic Farming, Community, crop-per-farm data).
- `mana-polam-frontend.zip` -> its level definitions (which pages each level gets) and the level-based dashboard idea.

## What changed

**Each level now has its own workspace.** Choose the level at registration (or switch it in Profile & Settings) and everything follows it:

| | Beginner | Intermediate | Expert |
|---|---|---|---|
| Sidebar pages | 9 + account | 14 + account | 19 + account |
| Look | Green, large friendly cards | Teal/blue operations board | Indigo, dark command centre |
| Dashboard | Guided: today's step, setup checklist, simple tasks, tip of the day | KPIs, crop monitoring board, work planner, mandi prices, costs | KPI console, decision-support signals, spend breakdown, farm portfolio table, expert modules |
| Mobile bottom bar | Home, Journey, Tasks, Learn, More | Home, Farms, Tasks, Finance, More | Command, Analytics, Crop Health, AI, More |

Beginner sidebar: Home, My Farming Journey, Today's Tasks, Crop Guide, Learning Centre, Ask an Expert, My Farm, Weather, Harvest & Selling, Profile, Help.
Intermediate adds: Crop Planner, Irrigation, Inventory, Organic Farming, Expenses & Finance, Mandi Prices, Profit & Loss.
Expert adds: AI Assistant, Pest & Disease (AI), Marketplace, Government Schemes, Community & Experts.

**Guards.** The sidebar, bottom bar, header search, footer shortcuts, "More" page and "All features" page only show pages of the current level. If a page outside the level is reached anyway, a friendly "not part of your workspace" screen appears. Changing level in Profile returns to the new level's Home.

## Where to edit
- `src/levels/levelConfig.js` - the ONE file that lists which pages each level sees (sidebar groups, bottom bar, footer, access rules).
- `src/dashboards/BeginnerDashboard.jsx`, `IntermediateDashboard.jsx`, `ExpertDashboard.jsx` - the three home pages. `src/shared/pages/Dashboard.jsx` picks one.
- `src/levels-theme.css` - level colours and dashboard styles (loaded after `mockup-theme.css`).
- `src/components/Sidebar.jsx`, `Header.jsx`, `Footer.jsx` - now level-aware.

## Notes
- The live app runs through `src/ManaPolam.jsx`. The older router-based folders (`src/levels/*/pages`, `src/app/LevelRouter.jsx`, `src/shared/legacy`, `src/shared/components/LevelShell.jsx`) are not used by `App.jsx`; they are kept untouched for reference.
- Expert "Decision support" is rule-based on the farmer's own records and live weather. It is not a yield or price forecast.
- Run: `npm install` then `npm run dev`.
