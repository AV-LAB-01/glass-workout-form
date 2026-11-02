# AGENTS.md — glass-workout-form

## 1. What it is

Real-time AI workout form correction HUD for Meta Ray-Ban Display glasses (600×600 PWA, Chrome mobile fallback): `getUserMedia` camera feed, TensorFlow.js + MoveNet (SINGLEPOSE_LIGHTNING, CDN) pose detection, angle-based form analysis per exercise (squat, deadlift, push-up, plank, lunge, curl), rep counting, green/yellow/red HUD feedback, workout history in localStorage, Supabase auth + Stripe paywall (both **placeholder**). Target $6.99/mo, 3 free workouts. There is **no PRD.md and no README**: none found on disk (verified). The closest specs are `SOUL.md` (identity, tech, features, gaps) and `BRAND.md`/`store-listing.md`.

## 2. Stack and layout

- Stack: vanilla HTML/CSS/JS PWA, no framework, no node dependencies. Node only for tests/build. NOT Godot/Unreal.
- Entry points: `index.html` (app, ~55KB, inline CSS/JS/i18n-based), `marketing.html` (landing), `listing.html` (Pages listing).
- PWA: `manifest.json` + `sw.js` (offline-first); relative `start_url`/`scope`.
- `sound-cues.js` — audio/haptics module (imported by app and tests).
- `tests/` — `app.test.js`, `sound-cues.test.js` (Node built-in test runner).
- `scripts/build.js` — static build into `dist/` (index, demo.html, manifest, sw, icons, legal pages).
- `locales/` — only `en.json` (SOUL.md says i18n strings are also inline in index.html; 10 locales NOT all present).
- `store-art/` — listing mock, feature graphic, HUD still, icon kit.
- Root docs: `SOUL.md`, `BRAND.md`, `ISSUES.md`, `checklist.md`, `BUILD_LOG.md`, `JOURNAL.md`, `AGENT-LOCK.md`, `GLASS-LOOP-STATUS.json`, `ASSET-PROMPTS.md`, `source-of-truth.htm`.
- `v101/v201/v301glass-workout-form/` each contain `Config/ Content/ Source/` (v101 explicitly says it is a dead branch in its README) — extras, not part of the PWA build.

## 3. Run, build, test

- Tests (observed passing 2026-10-28): `npm test` (runs `node --test tests/*.test.js`) — 18 pass, 0 fail.
- Build: `npm run build` (runs `node scripts/build.js`) — regenerates `dist/`. NOT re-run this round to avoid changing out-of-scope files; last recorded as OK in `GLASS-LOOP-STATUS.json` (round 2, unverified this session).
- Serve locally: no script found. Static hosting only — e.g. `npx serve` style would need a network install (not tested, unverified). Port-check against `D:\MASTER.env` before any dev server.
- No install step: zero node_modules dependencies.

## 4. Current state

- Git repo: yes. Remote: `origin git@github.com:AV-LAB-01/glass-workout-form.git` (2 commits; last `f597dd2 feat: add public listing.html for GitHub Pages`). Untracked: `ASSET-PROMPTS.md`, `source-of-truth.htm`. Pages HTTPS and device display: unverified.
- Working: app HUD with pose detection scaffolding, rep/set history fixes, deadlift counting, haptics (`navigator.vibrate`) + sound cues, relative PWA assets, GDPR/legal modals, SEO/OG tags, camera-free `dist/demo.html`, 18/18 tests.
- Stubbed/placeholders: Supabase auth keys, Stripe checkout (no backend), cloud sync. Locales: 10 claimed, only `en.json` exists.
- Status per `ISSUES.md`: V3 scaffold round done; open HIGH items = glasses device test, angle calibration, Supabase sync, real keys.

## 5. Next 3 steps

1. Populate `locales/` with the remaining 9 locale JSONs and wire index.html to `en.json` (SOUL.md "Next" note; smallest concrete step).
2. Calibrate ideal angles per user proportions (open HIGH issue) — read the exercise config objects in index.html first; follow Ponytail (smallest complete change + one test).
3. Align the Git tree with reality: commit or remove the two untracked files, then confirm Pages serves `/index.html` and `/listing.html` (remote/Pages changes need human approval per hub rules).

## 6. Human-only

- Listing/publishing: GlassApps submit or any store listing; making anything public.
- Any account creation, payment, or spend: only real Supabase/Stripe credentials may be supplied and wired by a human.
- Device testing: Ray-Ban Display (600×600) browser test and Chrome mobile fallback — human only.
- Git push / remote changes / GitHub Pages deployment.

## 7. Rules

- Code changes follow `D:\AV-HUB\HUB-DASHBOARD\HUB-OPS\fleet\rules\PONYTAIL.md` (read what you touch, reuse, smallest complete change, one test for non-trivial logic, never cut validation/a11y/security).
- Hub rules: `D:\AV-HUB\HUB-DASHBOARD\HUB-VRXR\GLASS\AGENTS.md` (600×600 HUD constraints, human gates for store/device/publish, secrets never committed, do not delete project folders).
- Log changes in `BUILD_LOG.md`/`JOURNAL.md`. Marketing copy: UK English, read `HUB-AFFILIATE\MARKETING-SKILLS.md` first; never invent reviews/ratings/results.

Unverified summary: build not re-run this session; Pages URL / glasses rendering / live camera inference / CDN model availability / i18n beyond en.json — all unverified here.
