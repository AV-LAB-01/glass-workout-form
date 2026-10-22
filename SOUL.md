# glass-workout-form
> Real-time AI workout form correction overlay for smart glasses HUD

## Identity
- **Hub:** WEARABLES
- **Stage:** V3
- **Type:** Smart Glasses Web App / PWA
- **Platform:** Meta Ray-Ban Display (600x600 HUD), Chrome Mobile fallback
- **Deploy:** aeternusvita.io/wearables/workout-form
- **Price:** $6.99/mo (3 free workouts, then paywall)
- **ROI Score:** 7/10

## Tech
- Vanilla HTML/CSS/JS (no framework)
- 600x600 viewport, high-contrast HUD
- TensorFlow.js + MoveNet (SINGLEPOSE_LIGHTNING) from CDN
- getUserMedia camera feed with mirrored preview
- Real-time pose keypoint rendering overlay
- Angle-based form analysis engine
- Rep counter with per-exercise state machines
- localStorage for workout history & stats
- Supabase auth (placeholder keys)
- Stripe paywall integration (placeholder)
- i18n: 10 locales planned (en, es, fr, de, it, pt, zh, ja, ko, ar)
- PWA: manifest.json + service worker (offline-first)
- SEO + Open Graph meta tags
- GDPR cookie consent banner
- Google Analytics 4

## V3 Features
1. Camera feed via getUserMedia
2. Pose detection using TensorFlow.js + MoveNet
3. Form analysis: compare detected angles to ideal form per exercise
4. Real-time HUD feedback: green=good, yellow=adjust, red=bad + correction text
5. Exercise library: squat, deadlift, push-up, plank, lunge, curl
6. Rep counter using pose state machine
7. Workout history + daily stats in localStorage
8. Supabase auth with placeholder keys
9. Stripe $6.99/mo — 3 free workouts then paywall
10. i18n: 10 locales (pending `locales/` files)
11. PWA with offline support (sw.js V3)
12. Legal + GDPR compliance (inline modal; standalone pages pending)
13. SEO + Open Graph
14. marketing.html landing page

## Files
- index.html — Full V3 HUD app with inline i18n strings and inline legal modal
- marketing.html — Conversion landing
- manifest.json — PWA manifest (`start_url` currently `.`; should be `/`)
- sw.js — Service worker
- AGENT-LOCK.md — Build provenance (Kimi)
- BRAND.md, SOUL.md, ISSUES.md

## Known Gaps
- **Missing `locales/` directory** — i18n strings are currently hardcoded in `index.html`.
- **Missing standalone `privacy-policy.html` and `terms.html`** — legal copy is inline only.
- `manifest.json` uses relative `start_url: "."` and `scope: "."` instead of `/`.
- Placeholder Supabase/Stripe keys.
- PWA icon assets generated.

## Architecture
- Single-page app, self-contained index.html
- Inline CSS/JS for offline cache efficiency
- Modular state management (exercise, reps, sets, auth, plan)
- Exercise definitions as config objects (keypoints, ideal angles, thresholds, tips)

## Notes
- Next: extract hardcoded strings to `locales/*.json`; create standalone `privacy-policy.html` and `terms.html`; fix manifest `start_url`; swap real keys.

## V3+ (agent)
- M2: haptics (WorkoutCues.hapticPattern -> navigator.vibrate in playSound; tests 8/8) + generated og-image.png (meta updated to og-image.png).
