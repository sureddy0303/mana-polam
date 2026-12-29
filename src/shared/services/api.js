const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '');
const DEMO_MODE = String(import.meta.env.VITE_DEMO_MODE ?? 'true').toLowerCase() === 'true';
const DEMO_PREFIX = 'mana_demo_';

export function getToken() { return localStorage.getItem('mana_token'); }
export function isDemoMode() { return DEMO_MODE; }

export function setSession(token, user) {
  if (!token) throw new Error('The application did not return an access token.');
  localStorage.setItem('mana_token', token);
  localStorage.setItem('mana_user', JSON.stringify(user || {}));
}
export function clearSession() {
  localStorage.removeItem('mana_token');
  localStorage.removeItem('mana_user');
}

function normalizeApiPath(path) {
  return path.replace(/^\/api\/v1\/soil-irrigation(?=\/|\?|$)/, '/api/v1/soil');
}
function parseBody(options) {
  if (!options.body) return {};
  try { return JSON.parse(options.body); } catch { return {}; }
}
function unwrap(payload) { return payload?.data && typeof payload.data === 'object' ? payload.data : payload; }
function readCollection(key) {
  try { const value = JSON.parse(localStorage.getItem(`${DEMO_PREFIX}${key}`) || '[]'); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function writeCollection(key, value) { localStorage.setItem(`${DEMO_PREFIX}${key}`, JSON.stringify(value)); }

// Local-only adapter keeps the frontend navigable and interactive before the API is built.
// It is intentionally a demo store, not secure authentication or a production database.
function demoRequest(path, options = {}) {
  const clean = normalizeApiPath(path);
  const url = new URL(clean, 'http://demo.local');
  const pathname = url.pathname.replace(/^\/api\/v1\//, '');
  const method = (options.method || 'GET').toUpperCase();
  const body = parseBody(options);

  if (pathname === 'auth/register' || pathname === 'auth/login') {
    const user = pathname.endsWith('register')
      ? { id: `demo-${Date.now()}`, name: body.name || 'Farmer', email: body.email || '', role: 'farmer', level: body.level || body.experience_level || 'beginner', experience_level: body.level || body.experience_level || 'beginner' }
      : (() => { try { return JSON.parse(localStorage.getItem('mana_user') || '{}'); } catch { return {}; } })();
    if (body.email) user.email = body.email;
    if (body.name) user.name = body.name;
    if (body.level || body.experience_level) user.level = user.experience_level = body.level || body.experience_level;
    return { access_token: 'local-demo-session', token_type: 'bearer', user };
  }
  if (pathname.startsWith('auth/otp/')) return { message: 'OTP sign-in needs a configured backend. Use email and password in local demo mode.' };

  const parts = pathname.split('/').filter(Boolean);
  let key = parts[0] || '';
  if (key === 'market' && parts[1] === 'watchlist') key = 'market_watchlist';
  const id = parts[key === 'market_watchlist' ? 2 : 1];
  const rows = readCollection(key);

  if (method === 'GET') return rows;
  if (method === 'POST') {
    const record = { id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, ...body, created_at: new Date().toISOString() };
    writeCollection(key, [record, ...rows]);
    return record;
  }
  if (method === 'PUT' || method === 'PATCH') {
    const next = rows.map(row => String(row.id) === String(id) ? { ...row, ...body, id: row.id, updated_at: new Date().toISOString() } : row);
    writeCollection(key, next);
    return next.find(row => String(row.id) === String(id)) || { id, ...body };
  }
  if (method === 'DELETE') {
    writeCollection(key, rows.filter(row => String(row.id) !== String(id)));
    return null;
  }
  return {};
}

export async function api(path, options = {}) {
  if (DEMO_MODE) return demoRequest(path, options);

  const headers = { Accept: 'application/json', ...(options.headers || {}) };
  if (options.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE}${normalizeApiPath(path)}`, { ...options, headers });
  } catch {
    throw new Error(`Cannot reach the Mana Polam backend at ${API_BASE}. Start FastAPI and check VITE_API_BASE_URL and CORS.`);
  }
  if (response.status === 204) return null;
  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json') ? await response.json().catch(() => ({})) : await response.text().catch(() => '');
  if (!response.ok) {
    const detail = typeof payload === 'string' ? payload : (payload.detail || payload.message || payload.error);
    throw new Error(detail || `Backend request failed (${response.status}).`);
  }
  return payload;
}
export function getApiBaseUrl() { return API_BASE; }
