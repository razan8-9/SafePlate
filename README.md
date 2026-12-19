# SafePlate — HACCP + Allergen Kit for Restaurants, Cafés & Small Food Businesses

**Live:** https://razan8-9.github.io/SafePlate/

A mobile-first, offline-friendly web app that replaces the paper pile in restaurants, cafés, small bakeries, catering kitchens, home cooks' businesses and market stalls: a status dashboard, temperature logs with a corrective-action workflow, daily HACCP checklists, a dish → allergen matrix, a label designer, a weekly compliance report, and a customer QR allergen menu — in **Arabic, Hebrew and English** with full RTL.

Built by Razan Jaber, a software developer and microbiologist who spent 2021–2025 doing food-safety / HACCP work in a bio lab. This is the tool she wished the small places she inspected had.

## What it does

- 📊 **Dashboard** — today's status at a glance: equipment logged, checklist %, open alerts, 7-day compliance, and an overdue list (missing temperature logs, unfinished checks).
- 🧪 **Demo vs. my business** — explore with sample data for the clearly fictional **Demo Café — Sample Kitchen** (مقهى تجريبي — مطبخ نموذجي / בית קפה לדוגמה — מטבח לדוגמה; not a real business), then one tap clears it into a setup flow for your real business profile (name, logo text, address, phone, owner, staff initials).
- 🌡️ **Equipment & temperature logs** — your own fridges/freezers/hot-holding units, each with a custom safe range and location. Out-of-range readings trigger a **corrective-action workflow** (moved food / called technician / discarded / reheated…) and stay as open alerts until marked resolved. Every log carries staff initials.
- ✅ **Daily HACCP checklists** — opening, cleaning and closing checks, **fully trilingual** (AR/HE/EN), ticked with staff initials and timestamps, stored per date.
- 🍽️ **Dish → allergen matrix** — EU 14 allergens, tap-to-tag editor, print-ready A4 matrix.
- 🏷️ **Label designer** — pick a dish, prep date, use-within days, copies and storage note; print labels with use-by date and allergens.
- 📱 **Customer QR allergen menu** — the menu is encoded *inside the link itself* (base64url JSON in the URL hash). No account, no server. QR is generated **locally** (bundled library, works offline), with a printable table tent and share/copy link. Customers filter "hide sesame / milk / …".
- 👋 **Welcome tour, streaks & points** — 3-step first-run guide, checklist streak 🔥, points/levels, food-safety tip of the day, 14-day compliance chart.
- 🌡️ **Quick-log** — tap equipment, big −/+ stepper + preset chips, optional thermometer photo (compressed, stored only on the device), per-equipment temperature sparkline with safe-range band.
- 🥛 **Expiry tracker** — opened ingredients/prep with use-by countdowns and expired/today/soon alerts on the dashboard.
- 📒 **Logbook** — supplier deliveries, pest control, deep cleaning, staff training, incidents, with repeat schedules and next-due/overdue badges.
- 🔍 **Dish search, ★ customer favorites**, printable hand-washing & allergen posters, dark mode.
- 🍽️ **Saffy the mascot (v7)** — an animated plate-chef (صافي / סאפי) who reacts to your day (worried on open alerts, celebrating when all done), gives a food-safety tip when tapped, and greets customers on the QR menu.
- 🎮 **Training mini-games** — Allergen Match, Temperature Quiz and Spot the Hazard: 60-second staff training that earns points, wins and badges. Plus a daily challenge (+15 ⭐), an 19-badge shelf with missions, level progress, confetti celebrations (reduce-motion respected) and optional WebAudio sound effects (off by default).
- 🌡️ **Living thermometer gauges** — equipment cards show an animated liquid-fill thermometer with safe-range band and green/red glow, next to the trend sparkline.
- 📸 **Shareable Food-Safety Star card** — one tap renders a PNG score card (points, level, streak, badges) to share or download. Swipe between tabs on the device; customer dishes animate in with a live "showing N dishes" filter count.
- ♿ **Accessibility (in Settings since v29)** — larger text (3 sizes), high contrast, reduce motion, dyslexia-friendly spacing, bigger touch targets, strong focus highlight, read-screen-aloud (speech synthesis, AR/HE/EN). Persisted on device; status always icon + text, never color alone.
- 🔍 **Find anything (v9)** — Settings → All features opens **All features**: every page, action, dish and fridge grouped with icons, searchable in Arabic, Hebrew or English (try `ملصقات`, `גיבוי`, `labels`). Tap a result and SafePlate jumps straight to that section and flashes it — no hunting through tabs.
- ⚙️ **Settings page (v9)** — one clear ⚙️ page for language, business profile, staff, equipment, dark mode, sound, accessibility, backup export/import, demo/reset and About (Developed by Razan Jaber / رزان جبر / רזאן ג׳בר), instead of settings scattered inside More.
- 🛵 **Wolt-style home (v17)** — greeting + live search, category chips/cards that open bottom sheets, a **live routine tracker** (fitness → temps → opening → expiry → cleaning → closing → handover, with current step + ETA), **For-you smart suggestions** from your own records, **pinned favourites ☆**, **recently used**, and **Repeat yesterday**: yesterday’s routine as a guided queue where you enter today’s *fresh* measurements (old readings are shown only as a guide and are never copied as today’s record).
- 🚀 **Start / Business setup card (v16)** — prominent card on Home and in Settings in both modes: demo shows “Start my business”; business mode shows Edit business profile, Equipment and Reset to demo (with confirmation), so the entry point never disappears.
- 🏷️ **Scan-to-Log QR stickers (v11)** — printable sticker sheet, one QR per fridge; staff scan and quick-log opens with that unit preselected (`?log=equipmentId` deep link). Less typing, fewer wrong-fridge logs.
- 💬 **WhatsApp shift handover (v11)** — one tap sends the owner a prefilled WhatsApp summary (logs, checks, open alerts with corrective actions, expiring items) or an alert-only message. No API, no account.
- 🥜 **Ingredient→allergen auto-detect (v11)** — type ingredients in English, Arabic or Hebrew (tahini / طحينة / טחינה) against a ~200-item Levantine dictionary; Saffy suggests allergens, the owner taps to confirm — never auto-added.
- 🦠 **Danger-zone bacteria clock (v11)** — food-out timer with multiplying cartoon bacteria (doubling ~every 20 min), warnings at 1h/2h, session saved to the logbook. Educational visual with disclaimer.
- 🕵️ **Mock Inspector (v11)** — Saffy quizzes staff with 5 questions built from the business's real records in 60 seconds, scored into points/badges like the other training games.
- 🤲 **Halal · Kosher · Dietary (v19)** — tag every dish halal / kosher / vegetarian / vegan, with meat/dairy/pareve type and ingredient flags (pork, alcohol, gelatin, meat, dairy — auto-suggested from ingredients in AR/HE/EN, owner confirms). Certification status is explicit: **self-declared** (owner's word) vs **certified** with certifier name + expiry date, expiring/expired certificate alerts on Home and in Dishes, and a Welcome Table overview (coverage counts, untagged dishes). Customers filter the QR menu by halal/kosher/vegetarian/vegan, hide pork/alcohol/gelatin/meat/dairy, or show **certified only**. Staff checklists add label/certificate checks and meat–dairy / halal separation checks. **SafePlate does not certify halal or kosher and gives no religious rulings** — tags are the business's own records; customers should check the certificate and ask the business.
- 👆 **Category chips that visibly work (v20)** — tapping a Home category chip (All / Daily safety / Food & allergens / …) now shows that category's tools immediately under the chips, marks the chip ✓ active, and keeps the chip row scrolled where you left it. A swipe-then-tap is never eaten by the ghost-click guard.
- 🍽️ **For restaurants too + contrast audit (v24/v25)** — fixed white-on-cream hero/Help text (`.card` background had overridden `.hero`), darkened promo/button/chip gradient ends so white text passes everywhere, and fixed dark-mode pale text on light banners/search/ask/label surfaces. **v26** dark-mode audit: WhatsApp handover preview, guest checker, status badges, prices/links, diet pills, placeholders and print output all pinned to >=4.5:1 contrast in both modes. Audience wording — audience wording now names restaurants and caterers alongside cafés, bakeries, home cooks and food stalls, in Arabic (للمطاعم والكافيهات والمخابز…), Hebrew (למסעדות, בתי קפה ומאפיות…) and English, across the Help guide, page title/meta, Finder search and this README.
- ✨ **Premium look (v23)** — deep-teal + gold + cream design system: gradient-mesh hero with gold rings, glass top bar and floating pill bottom navigation, warm glass cards with layered depth, gold-accent KPIs, Saffy in a gold halo, polished empty states and a matching app icon. Circular category capsules and the ⇆ quick switcher kept; dark mode, RTL, accessibility (contrast mode flattens decoration) and offline use unchanged.
- 📈 **Weekly compliance report + inspection pack** — 7-day logs/alerts/checklist completion, printable inspector summary, JSON backup export/import with a backup reminder.

## Decisions & trade-offs

- **No backend, on purpose.** A QR menu that needs a server dies when the subscription lapses. Encoding the menu in the URL means no menu database or subscription is needed; the printed QR keeps working while the SafePlate page is hosted at that address. Trade-off: very large menus make dense QR codes — fine for a café, wrong for a 200-dish chain.
- **Vanilla JS, no build step.** One `core.js` of pure functions (temperature rules, dashboard/weekly stats, allergen filtering, menu encoding) shared by the browser app and the Node test suite. The only bundled dependency is the MIT-licensed `qrcode-generator` (`qr.js`) so QR codes work offline with no CDN.
- **Records live on the device** (localStorage). Private and offline in a kitchen with bad signal. Trade-off: no multi-device sync — JSON backup/import is the escape hatch, and a sync backend is the obvious paid tier.
- **Honest scope.** SafePlate supports HACCP-style record-keeping. It is **not** certification, inspection, medical or legal advice, and says so in the app in all three languages. Allergen data is only as good as what the business enters. Default temperature targets are Israel-oriented (fridge/cold display 0–4°C, freezer ≤−18°C, hot holding ≥65°C, cooking/reheating ≥75°C); product labels and the business license may be stricter and always win. The allergen list is the EU 14 — in Israel, broad beans (fava, G6PD sensitivity) should also be checked separately.
- **Privacy.** No account and no tracking of users or businesses. Records stay in localStorage on the device; data leaves only when the user shares/exports it (WhatsApp, QR menu link, backup file). The web host can see normal page requests.
- 👁️ **Anonymous visit counting (v27)** — one invisible [Hits](https://hits.sh/) image ping per open, no signup, no cookies: app opens and customer QR-menu opens counted **separately**, with a fixed counter name only — no names, dishes, temperatures, records, URL/hash/query or referrer is ever sent (menu contents stay in the link hash on the device). Fail-silent offline; browser Do Not Track / Global Privacy Control disables it. Counts are public totals (weekly/monthly/total, bots included — opens, not people): [app](https://hits.sh/razan8-9.github.io/SafePlate-app/) · [customer menu](https://hits.sh/razan8-9.github.io/SafePlate-customer-menu/). Disclosed in-app in Arabic, Hebrew and English (Settings → About, Help → “Where is my data?”). CounterAPI.com was evaluated and rejected (API returned 502s); GoatCounter remains the upgrade path if country/device breakdowns are ever wanted (needs Razan's free signup).
- 🧭 **Organized UI (v29)** — top bar is just the logo + one ⚙️ **Settings** button. Language (AR/HE/EN), dark mode, sound, Ask Saffy, Help & guide, Find anything, welcome tour and all accessibility controls live in one Settings hub with section jump chips, alongside business profile, equipment, backup, safety targets, demo/reset and About. Home promo banner row, duplicate category-card grid and quick-actions row removed; change-guard / certificate / backup alerts merge into a single “Needs attention” banner. The ⇆ Tools quick switcher stays (one floating button) and Saffy still greets on Home; the customer QR menu keeps its own ♿ button since it has no Settings. Pressing ⚙️ **Settings** again closes it and returns to the tab/page you came from (v30 toggle, top bar / sidebar / More card). The ⇆ Tools button floats clear above the bottom nav with safe-area spacing and nav labels never wrap (v31).
- **AI disclosure.** SafePlate was built with AI assistance and reviewed/tested by Razan Jaber. Ask Saffy is not an AI model — it is offline keyword matching over the business's own records.

## Tests

```bash
node tests/core.test.js   # 62 tests: temp ranges (incl. custom equipment), dashboard
                          # overdue/alerts, weekly report, trilingual checklists,
                          # allergen filtering, menu encode/decode, backup due
```

Plus `tests/boot.test.js` (12 corrupt/partial-state + fictional-demo migration scenarios — never a blank page) and `tests/interaction.test.js` (165 jsdom interactions: tour, accessibility toolbar, quick-log stepper/presets, streak, dish search, favorites, expiry/logbook, dark mode, AR RTL, Saffy mascot tips, daily challenge, badge shelf, all three mini-games, thermometer gauge, sound toggle, finder directory + trilingual search navigation, settings page, WhatsApp handover, danger clock, sticker sheet, allergen auto-detect, mock inspector, help guide, guest allergen checker, staff fitness log, cooking CCP, allergen change guard, emergency card, rescue bag, Ask Saffy chat, always-visible Start/Business setup card in demo and business mode, Wolt home search/chips/promos/tracker/repeat/pins/recent/bottom sheet + Arabic RTL, chip-row horizontal touch never swipes tabs + ghost-click suppression).

## Run locally

Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000`.

## Roadmap

Multi-site sync, staff PINs, supplier temperature checks, PDF inspection pack, paid setup service for Haifa food businesses.

## License

MIT — see [LICENSE](LICENSE). Bundled `qr.js` is qrcode-generator by Kazuhiko Arase (MIT).

- ❓ Help & guide (v12): trilingual guide with daily routine, tab explanations, install help and FAQ.
- 🚨 **Guest allergen-conflict checker (v13)** — guest allergy + dish → instant red/green answer with safe alternatives, in Dishes, QR Menu and the customer menu itself. Based on listed allergens; cross-contact warning kept.
- 🤒 **Staff fitness-to-work log (v13)** — opening sick check (fit quick-tap or symptoms category, action, earliest return date), unfit alerts on Home, fitness table in the inspection pack.
- 🍳 **Cooking / reheating CCP logs (v13)** — core-temperature entries guided to ≥75°C with live below-target corrective actions, history, resolve flow, points/badges and inspection-pack table.
- 🔄 **Allergen Change Guard (v14)** — editing/adding/removing a dish diffs allergens, bumps menu version, banner until every staff member signs “I read it”; change log in inspection pack.
- 🚨 **Allergy Emergency Action Card (v14)** — severe-reaction signs, tap-to-call 101, general EpiPen steps (not medical advice), emergency timer and incident record.
- 🛍️ **Surplus Rescue Bag (v14)** — closing-time leftover bag with allergen label, pickup window, WhatsApp share, meals/CO₂e-saved counter (estimate), +10 ⭐ per bag.
- 🦉 **Ask Saffy Offline (v14)** — chat in Arabic/Hebrew/English answering from local records (expiry, alerts, fridge temps, dish/allergen lookup) with jump-to-feature buttons; no AI server.
