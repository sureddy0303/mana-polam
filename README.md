# Mana Polam — AgriVision Frontend

This is the frontend-first build of Mana Polam. It keeps the existing React + Vite application and provides three learning-level workspaces: Beginner, Intermediate and Expert.

## Frontend scope

- Responsive landing, registration and login screens.
- Three learning-level dashboards with level-specific navigation.
- Farm, crop, tasks, expenses, inventory, soil/irrigation, weather, market, reports and marketplace screens.
- Learning, expert support, community, schemes, crop-health and AI-assistant workspaces.
- Shared responsive application shell, mobile bottom navigation and footer.
- Telugu/English-ready UI structure; complete translation coverage is a later frontend task.
- Forms and CRUD screens use the shared API client.

## Run in frontend-only preview mode

1. Install Node.js 20 or later.
2. Open this `frontend` directory in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Keep `VITE_DEMO_MODE=true` for the frontend-only phase.
6. Run `npm run dev` and open the URL printed by Vite (normally `http://localhost:5173`).

In demo mode, records are stored in the current browser's `localStorage`. This makes forms, lists, edits and deletes usable before the backend is developed. Demo records are local to that browser and are not shared with other devices or users. Demo login is not secure authentication and must never be used for production.

## Connect the backend later

When the FastAPI backend is ready:

1. Set `VITE_DEMO_MODE=false`.
2. Set `VITE_API_BASE_URL` to the FastAPI URL, for example `http://127.0.0.1:8000`.
3. Configure backend CORS for the frontend origin.
4. Align the request/response shapes with the API contract.
5. Test authentication, ownership checks and every CRUD workflow against the real database.

The frontend API client sends a Bearer token when one is present. Soil & Irrigation UI paths are mapped to the existing `/api/v1/soil` route.

## Important integration boundaries

- Weather and market data must be shown as live only when a real provider returns them; do not substitute sample values for live data.
- AI disease identification and AI assistant responses require a configured backend/provider and must be presented with suitable limitations.
- Google OAuth and OTP login require real provider configuration and backend verification.
- Learning-level selection changes explanation depth, not access permissions.
- The frontend does not decide data ownership or authorization; the backend must enforce both.
- Crop lifecycle recommendations need crop-, variety-, region-, season- and sowing-date-specific verified content before being presented as scientific advice.

## Production build

Run `npm run build`. The build could not be verified in the current editing environment because the supplied `node_modules` was platform-specific and reinstalling dependencies timed out. Run `npm install` on your Windows development machine, then `npm run build`.

## Security

Never put API keys, JWT secrets, database credentials, AWS credentials or Supabase service-role keys in frontend code or `VITE_*` variables. Only public frontend configuration belongs in Vite environment variables. Keep secrets in the backend environment. Rotate any credential that has been exposed in a shared archive or chat, and do not commit `.env` files.
