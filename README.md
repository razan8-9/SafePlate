# SafePlate — HACCP + Allergen Kit for Small Food Sellers

**Live:** https://razan8-9.github.io/SafePlate/

A mobile-first, offline-friendly web app that replaces the paper pile in small cafés, bakeries and market stalls: temperature logs with out-of-range flags, daily HACCP checklists, a dish → allergen matrix, printable labels, and a customer QR allergen menu — in **Arabic, Hebrew and English** with full RTL.

Built by Razan Jaber, a software developer and microbiologist who spent 2021–2025 doing food-safety / HACCP work in a bio lab. This is the tool she wished the small places she inspected had.

## What it does

- 🌡️ **Temperature logs** — fridge (0–5°C), freezer (≤ −18°C), hot holding (≥ 60°C), cold display (0–8°C). Out-of-range entries are flagged immediately, with a corrective-action note field, history table and a simple chart.
- ✅ **Daily HACCP checklists** — opening, cleaning and closing checks with progress, stored per date.
- 🍽️ **Dish → allergen matrix** — the EU 14 allergens, tap-to-tag dish editor, matrix view (icons + text, never colour alone).
- 🏷️ **Printable allergen labels** — per-dish labels with business name and date.
- 📱 **Customer QR allergen menu** — the whole menu is encoded *inside the link itself* (base64url JSON in the URL hash). No account, no server, no database. Customers scan, filter "hide sesame / milk / …", and see what they can eat.
- 🗂️ **Inspection pack** — printable summary (temps, compliance %, checklists, matrix) plus JSON export/import of all records.
- 🌍 **Trilingual AR/HE/EN** with RTL layout mirroring, sample café data on first load, localStorage persistence, service-worker offline cache, installable PWA manifest.

## Decisions & trade-offs

- **No backend, on purpose.** A QR menu that needs a server dies when the subscription lapses. Encoding the menu in the URL means the printed QR works forever, for free, on GitHub Pages. Trade-off: very large menus make long URLs/dense QR codes — fine for a café menu, wrong for a 200-dish chain.
- **Vanilla JS, no build step.** One `core.js` of pure functions (temperature rules, allergen filtering, menu encoding, checklist progress) shared by the browser app and the Node test suite. Recruiters can read the whole thing; there is nothing to `npm install`.
- **Records live on the phone** (localStorage). Private and offline in a kitchen with bad signal. Trade-off: no multi-device sync — JSON export/import is the escape hatch, and a sync backend is the obvious paid tier.
- **Honest scope.** SafePlate supports HACCP-style record-keeping. It is **not** certification, inspection, or legal advice, and says so in the app in all three languages. Allergen data is only as good as what the business enters.

## Tests

```bash
node tests/core.test.js   # 17 tests: temp ranges, allergen matrix/filtering,
                          # checklist progress, menu encode/decode (incl. Arabic/Hebrew), stats
```

## Run locally

Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000`.

## Roadmap

Multi-site sync, staff PINs, supplier/delivery temperature checks, use-by date tracking with alerts, PDF inspection pack, Hebrew/Arabic checklist localisation, paid setup service for Haifa food businesses.

## License

MIT — see [LICENSE](LICENSE).
