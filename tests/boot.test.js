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
function run(seed) {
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
  global.location = { hash: '', protocol: 'https:', pathname: '/SafePlate/' };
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
console.log(failures ? failures + ' boot tests FAILED' : scenarios.length + ' boot tests passed');
process.exit(failures ? 1 : 0);
