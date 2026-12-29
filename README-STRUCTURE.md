# Mana Polam frontend structure

```text
frontend/
├── public/
├── docs/
│   └── requirements/
├── src/
│   ├── app/                         # Learning-level routing
│   ├── levels/
│   │   ├── beginner/                # Beginner dashboard, layout and pages
│   │   ├── intermediate/            # Intermediate dashboard, layout and pages
│   │   └── expert/                  # Expert dashboard, layout and pages
│   ├── shared/
│   │   ├── components/              # Shared application shell, navigation and footer
│   │   ├── legacy/                  # Existing landing, auth and shared dashboard/workspaces
│   │   ├── pages/                   # Reusable farm, crop, finance, weather and reports pages
│   │   ├── services/                # API client and frontend demo adapter
│   │   ├── styles/                  # Shared global and responsive styles
│   │   └── assets/                  # Shared assets (when added)
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── package.json
└── README.md
```

Each learning level has its own dashboard and navigation. Shared domain pages are reused so farm and crop records remain consistent between learning levels. `CropJourney` and `HarvestSales` provide dedicated crop lifecycle and harvest/sales workflows.

Frontend-first preview mode stores test records in browser `localStorage`. Set `VITE_DEMO_MODE=false` only when the FastAPI API is ready and configured.

## ManaPolam.jsx split (screens extracted)

`src/ManaPolam.jsx` now only holds shared state, handlers and the workspace shell. Every screen is its own file and receives exactly the state/handlers it uses as props.

Workspace pages live in `src/shared/pages/` (existing files were updated):

| Page (page id) | File |
| --- | --- |
| Dashboard (home) | Dashboard.jsx (new) |
| Crop Journey | CropJourney.jsx |
| All Farm Features | FeatureHub.jsx |
| More | MorePage.jsx (new) |
| Crops | CropRecords.jsx |
| Crop Calendar / tasks | Farmtasks.jsx |
| Expenses & Finance | Expenses.jsx |
| Harvest & Selling | HarvestSales.jsx |
| My Farm | Myfarms.jsx |
| Irrigation & Water | SoilIrrigation.jsx |
| Pest & Disease | HealthPage.jsx (new) |
| Market Prices | MarketPrices.jsx |
| Reports | Analytics.jsx |
| AI Assistant | AssistantPage.jsx (new) |
| Learning | LearningPage.jsx (new) |
| Profile / Settings | ProfilePage.jsx / SettingsPage.jsx (new) |
| Inventory | Inventory.jsx |
| Schemes / Community / Contact | InfoPage.jsx (new) |

Other extracted pieces:

- `src/screens/onboarding/` - Welcome, Language, Auth (register + login), Level, Farm, IrrigationSetup, SelectCrop, CropDetails
- `src/components/` - Header, Footer, RecordModal, FormControls (Field, Select, Button)
- `src/data/manaPolamData.js` - cropCatalog, taskSeed, features, defaultFarmer, read()

`WeatherPage.jsx` and `Marketplace.jsx` were not part of `ManaPolam.jsx` and are unchanged.
