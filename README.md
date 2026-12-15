# Grasshopper BD — ঘাসফড়িং

Offline bilingual (English / বাংলা) field guide to the grasshoppers of Bangladesh.
Muse Project Factory run **#644** (2026-12-15, 15:00 Asia/Dhaka slot).

**Live site:** https://fahad3235.github.io/grasshopper-bd/
**Repository:** https://github.com/fahad3235/grasshopper-bd

## Problem

Grasshoppers are everywhere in Bangladesh's rice fields — as crop pests, bird food
and the soundtrack of a sunny field — but there is no small, offline, bilingual
guide that names the species actually recorded in Bangladesh studies and explains
the famous 20x jump, the belly-ears and the egg-to-adult life cycle.

## Features

1. **Guide** — 6 source-labelled fact cards (20x leap, 754 Savar COI samples,
   35 Hathazari pest species, ~5 moults, tympana on the 1st abdominal segment,
   159 recorded rice pest species).
2. **Species** — 10 grasshoppers recorded in Bangladesh rice-field studies
   (*Oxya velox*, *O. chinensis*, *O. fuscovittata*, *Hieroglyphus banian*,
   *H. bettoni*, *Acrida exaltata*, *Atractomorpha lata*, *Chondracris rosea*,
   *Phlaeoba tenebrosa*, *Choroedocus violaceipes*) with EN/বাংলা search and a
   rice-field / grass habitat filter. Honestly labelled: this is the recorded-in-
   studies list, **not** a complete national checklist.
3. **Jump Lab** — enter a grasshopper's body length and your height; get its
   ~20x leap and your human-equivalent jump (e.g. 4 cm → 80 cm; 165 cm → 33 m),
   with input validation. Plus the 3-stage life cycle (egg pod → nymph → adult).
4. **Field Log** — record sightings (place, date, count) with validation,
   delete entries, export/import JSON (strict format check), erase-all.
   Stored only in `localStorage`.
5. **Quiz** — 8 questions drawn only from the verified facts above, per-answer
   explanations, persisted best score.
6. **EN/বাংলা toggle** — persisted, with Bengali digits in বাংলা mode.
   Zero network requests; works fully offline; responsive at 390 px.

## Stack

Vanilla HTML/CSS/JS. `js/core.js` holds data + pure logic (also loadable in
Node for tests); `js/app.js` is the UI. No build step, no dependencies,
no secrets, no analytics.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/grasshopper-bd.git
cd grasshopper-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 32 unit tests over js/core.js
node tests/smoke.mjs      # 34 headless-Chromium smoke checks @1280 + @390
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Environment

No environment variables. No API keys. All state is `localStorage`
(`ghbd-lang`, `ghbd-log`, `ghbd-best`).

## Deployment

GitHub Pages, `main` branch, root folder. Push to `main` and Pages redeploys.

## Sources (checked 2026-12-15)

- Bangladesh Journal of Zoology 40(1): 89–100, 2012 — rice-field insect pests of
  Hathazari, Chattogram (Dec 2008–Nov 2009): 35 species, 30 genera, 13 families;
  *Oxya velox*, *O. chinensis*, *Hieroglyphus bettoni*, *H. banian*,
  *Atractomorpha* sp., *Acrida exaltata*; 159 rice pest species recorded in
  Bangladesh, 20–23 more damaging (Alam 1977, cited therein).
- Bangladesh Journal of Zoology 50(2): 217–229, 2022 — molecular identification
  of rice grasshopper pests: 754 samples from Savar paddy fields, six species
  COI-barcoded, five first reports for Bangladesh.
- Canal & River Trust grasshopper spotter guide — ~20x body-length leap,
  tympanal organ on the first abdominal segment, stridulation, ~5 moults.
- Wikipedia, "Grasshopper" (suborder Caelifera) — general biology.

## Limitations

- The 10-species list covers species named in the two Bangladesh studies above;
  Bangladesh certainly has more grasshopper species than these studies recorded.
- The 20x leap is a widely cited approximate figure, not a measurement of any
  one species; the Jump Lab is an educational scale illustration.
- Bengali species names are descriptive renderings, not official standard names.
- Field-log data lives only in your browser; export JSON to keep a copy.

## Status

PUBLISHED_AND_VERIFIED — see TEST_RESULTS.md. Built by the Muse Project Factory
(run #644); one project, built once, never repeated.
