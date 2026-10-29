# PUBLISH-READINESS - Workout Form (glass-workout-form)

Checked 2026-10-29 by file inspection, plus `npm test` and `node --check` (no install, no download, nothing published or submitted). Stage on disk: V3 demo (ISSUES.md).

**Target marketplace:** GlassApps catalogue (human account and submission, needs a public listing URL) plus adding the HUD URL in Ray-Ban Display Developer Mode (human, on the headset). Meta's own store does not exist yet (GLASS/SHIP.md). Apple App Store and Google Play are not targets for these folders.

## Test evidence (run 2026-10-29)
- `npm test`: 18 tests, 18 pass.
- `node --check` on sound-cues.js, scripts/build.js, sw.js and tests: pass.

## Present
- Own git repo (origin AV-LAB-01/glass-workout-form); untracked AGENTS.md, ASSET-PROMPTS.md, source-of-truth.htm, and now PRD.md
- Store art: `feature-graphic.jpg`, `hud-still.jpg`, `icon-kit-512.png`, `listing-mock.htm`, plus `store-art/generated/` (icon-1024, ui-hero)
- `privacy-policy.html`, `terms.html`, `marketing.html`, `listing.html`, `store-listing.md`, ten languages as inline dictionaries (`locales/` holds only en.json), PWA manifest and service worker, `dist/`
- Camera, TF.js MoveNet pose (SINGLEPOSE_LIGHTNING), six exercises with per-exercise tips, rep counting, colour feedback, sound cues, vibration, local history, wellness note on the HUD

## Missing
- Live Supabase and Stripe keys (placeholders only; payments and sign-in are not live, human-only)
- Per-user angle calibration (ISSUES.md)
- CSV export and Supabase history sync (both open in ISSUES.md)
- Review of the angle thresholds by a qualified coach
- Hardware test on the Ray-Ban Display and a phone
- Public listing URL: the AV-LAB-01 repos are private and GitHub Pages is off (SHIP.md); the live copy is on av-linux, tailnet and LAN only
- Live support contact (STORE-LISTING says a human must set it)
- GlassApps account and submission (human only)
- Device test on Ray-Ban Display and screenshots captured from the real device

## Flags (listing or draft claims against the code)
- Listing describes 'form and posture feedback' and 'coaching workflows'. The code compares joint angles with fixed ideal ranges and has no calibration; accuracy has not been checked by anyone who coaches. Keep claims to 'form prompts based on joint angles' and 'estimates for general wellness'.
- Google Analytics 4 (id G-0985K3ZXDR) loads unconditionally in `index.html` line 6-7, before any consent choice. The hub board already says to strip GA4 from store binaries (hub-glass.htm, 'Machine next'). `privacy-policy.html` contains no mention of analytics or Google, so the page behaves differently from its own policy.
- Price disagrees: SOUL.md says $6.99 a month, the in-app paywall says $0.99. Decide before any copy states a price.
- The pose model script and weights load from a CDN, so the first session needs a network.
- Camera frames are analysed in the browser; the listing's camera rationale ('analyze movement and posture') is accurate.

## Single next human step
Have someone who coaches these six lifts check the thresholds and the on-screen wording, then test on a phone and the Ray-Ban Display.
