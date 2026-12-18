// Boot tests: app.js init must never leave a blank page, whatever is in localStorage.
// Regression for 2026-12-18 iPhone blank-body bug (stale SW mix + partial-state crash).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let failures = 0;
function check(name, cond) {
  console.log((cond ? 'ok ' : 'FAIL ') + name);
  if (!cond) failures++;
}
function run(seed, search) {
  const els = {};
  const mk = () => ({ innerHTML: '', textContent: '', style: {}, hidden: true,
    classList: { add() {}, remove() {} }, dataset: {} });
  global.window = global;
  global.document = {
    getElementById: id => els[id] || (els[id] = mk()),
    querySelectorAll: () => [], documentElement: {}, createElement: mk,
    addEventListener: () => {}
  };
  global.localStorage = { _d: seed,
    getItem(k) { return this._d[k] || null; },
    setItem(k, v) { this._d[k] = v; } };
  global.sessionStorage = { getItem: () => null, setItem: () => {} };
  global.location = { hash: '', protocol: 'https:', pathname: '/SafePlate/', search: search || '', origin: 'https://razan8-9.github.io' };
  global.navigator = {};
  global.addEventListener = () => {};
  delete global.SafePlateCore;
  delete global.__spBooted;
  eval(fs.readFileSync(path.join(root, 'core.js'), 'utf8'));
  eval(fs.readFileSync(path.join(root, 'app.js'), 'utf8'));
  return els;
}
const scenarios = [
  ['fresh install', {}],
  ['v1 Arabic data', { 'safeplate-v1': JSON.stringify({ lang: 'ar', business: 'Café (sample)',
    dishes: [{ name: 'Hummus', price: '32', allergens: ['sesame'] }],
    temps: [{ unit: 'Main fridge', type: 'fridge', value: 9, date: '2026-12-18', time: '08:00', note: 'warm' }],
    checks: { '2026-12-18': { opening: { 'Wash hands, clean uniform / apron': true } } } }) }],
  ['v1 Hebrew empty', { 'safeplate-v1': JSON.stringify({ lang: 'he', business: '', dishes: [], temps: [], checks: {} }) }],
  ['partial v2 state (missing settings/staff/equipment)',
    { 'safeplate-v2': JSON.stringify({ version: 2, profile: { name: '' }, lang: 'ar' }) }],
  ['corrupt JSON', { 'safeplate-v2': '{corrupt' }],
  ['wrong types everywhere', { 'safeplate-v2': JSON.stringify({ version: 2, lang: 'xx', mode: 5,
    profile: 'nope', equipment: 'nope', staff: 3, temps: {}, checks: [], dishes: null, settings: 'x' }) }],
  ['nulls in arrays', { 'safeplate-v2': JSON.stringify({ version: 2, lang: 'en',
    profile: { name: 5 }, equipment: [null, { name: 'Fridge' }], staff: [null, 'RJ'],
    temps: [null, { date: '2026-12-18', value: 3 }], checks: {}, dishes: [null, { name: 'Soup' }],
    settings: { backupEveryDays: 'x', lastBackup: 5 } }) }]
];
for (const [name, seed] of scenarios) {
  let els, err = null;
  try { els = run(seed); } catch (e) { err = e; }
  check(name + ': boots, body rendered, fallback hidden',
    !err && global.__spBooted === true && (els.app.innerHTML || '').length > 200 &&
    (els.tabs.innerHTML || '').length > 50 && els['boot-fallback'].hidden === true);
  if (err) console.log('  threw:', err.message);
}

// Fictional demo rename (v8, force-migrated v10): legacy demo data migrates
// in-language whatever mode it was saved in; a different name the user typed
// themselves is preserved.
const legacy = 'Café Car' + 'mel';
let els2 = run({ 'safeplate-v2': JSON.stringify({ version: 2, mode: 'demo', lang: 'ar',
  profile: { name: legacy, address: '12 Rothschild Ave, Haifa', phone: '04-000-0000', owner: 'Razan J.', logoText: 'CC' },
  equipment: [{ id: 'eq1', name: 'Fridge', type: 'fridge', min: 0, max: 5, active: true }],
  staff: [], temps: [], checks: {}, dishes: [], settings: {} }) });
const saved2 = JSON.parse(global.localStorage.getItem('safeplate-v2'));
check('legacy demo migrates to fictional Arabic demo name, persisted',
  els2.app.innerHTML.includes('مقهى تجريبي — مطبخ نموذجي') &&
  !els2.app.innerHTML.includes(legacy) &&
  saved2.profile.name === 'Demo Café — Sample Kitchen' &&
  saved2.profile.logoText !== 'CC' && !/Rothschild/.test(saved2.profile.address));

els2 = run({ 'safeplate-v2': JSON.stringify({ version: 2, mode: 'demo', lang: 'he',
  profile: { name: 'המטבח שלי לבדיקה', address: '', phone: '', owner: '', logoText: '' },
  equipment: [{ id: 'eq1', name: 'Fridge', type: 'fridge', min: 0, max: 5, active: true }],
  staff: [], temps: [], checks: {}, dishes: [], settings: {} }) });
check('customized demo name is preserved',
  els2.app.innerHTML.includes('המטבח שלי לבדיקה') &&
  JSON.parse(global.localStorage.getItem('safeplate-v2')).profile.name === 'המטבח שלי לבדיקה');

// Exact Razan screenshot scenario (2026-12-18): legacy demo name saved in
// business mode, Hebrew UI, CC logo — must force-migrate to fictional demo.
els2 = run({ 'safeplate-v2': JSON.stringify({ version: 2, mode: 'business', lang: 'he',
  profile: { name: legacy + ' — Haifa', address: '12 Rothschild Ave, Haifa', phone: '04-000-0000', owner: 'Razan J.', logoText: 'CC' },
  equipment: [{ id: 'eq1', name: 'Fridge', type: 'fridge', min: 0, max: 5, active: true }],
  staff: [], temps: [], checks: {}, dishes: [], settings: { dark: true } }) });
const saved3 = JSON.parse(global.localStorage.getItem('safeplate-v2'));
check('legacy name in business mode force-migrates to fictional Hebrew demo',
  saved3.mode === 'demo' &&
  saved3.profile.name === 'Demo Café — Sample Kitchen' &&
  saved3.profile.logoText === '🧪' &&
  saved3.profile.address === 'Demo address — not a real business' &&
  els2.app.innerHTML.includes('בית קפה לדוגמה — מטבח לדוגמה') &&
  !els2.app.innerHTML.includes(legacy) &&
  !els2.app.innerHTML.includes('>CC<'));


// v11: Scan-to-Log deep link ?log=eq-id opens Temps with log form ready.
els2 = run({}, '?log=eq-freezer');
check('deep link ?log opens temps log form + stickers',
  els2.app.innerHTML.includes('id="log-form"') && els2.app.innerHTML.includes('sec-stickers'));
els2 = run({}, '?log=nope');
check('deep link unknown id still boots home', els2.app.innerHTML.includes('sec-home'));
console.log(failures ? failures + ' boot tests FAILED' : (scenarios.length + 5) + ' boot tests passed');
process.exit(failures ? 1 : 0);
