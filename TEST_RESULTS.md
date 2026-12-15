# Test results — grasshopper-bd (run #644, 2026-12-15)

Real runs in this VM, Node v24.22.1, headless Chromium (headless_shell-1187) over `file://`.

## Unit tests — `node tests/run-tests.js`

32/32 passed. Covers: species/fact/quiz/stage data integrity, jump calculator
(4 cm + 165 cm → 80 cm leap, 33 m human-equivalent) and its validation,
EN/বাংলা search, habitat filters (rice=6, grass=4), quiz scoring,
sighting validation, Bengali digits, JSON export/import round-trip and
rejection of junk / wrong-app / bad-entry imports.

## Smoke tests — `node tests/smoke.mjs`

34/34 passed (17 checks × 1280 px and 390 px): title, 5 tabs, 6 fact cards,
ঘাসফড়িং present, no horizontal overflow, 10 species, search Oxya=3,
grass filter=4, jump result 80 cm / 33 m, 3 life-cycle stages,
empty-place sighting rejected, sighting added, 32 quiz options,
quiz score 1/8 after one correct answer, বাংলা digits after toggle,
0 page errors, 0 http(s) network requests.

Note: the first two smoke attempts failed in the harness itself (Node `fetch`
could not reach Chrome's debug port); the harness was switched to plain
`node:http` + `--no-proxy-server` and then passed 34/34. No app code changed.
