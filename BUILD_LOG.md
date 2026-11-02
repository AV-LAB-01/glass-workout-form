
## 2026-10-21 — Review/fix/test round 2
- Added dependency-free npm test/build entry points and an explicit static build asset list. No files deleted or dependencies installed.
- Generated a camera-free dist/demo.html from the shared app, with simulated controls and a responsive HUD; added a visible wellness estimate / not medical advice notice.
- Made manifest and service-worker assets relative; scoped cache storage to this app and preserved other apps' caches.
- Fixed lost set reps, cumulative history totals, deadlift primary angle, initial-position gating, exercise switching, plank history, tracking gaps, back tilt measurement and invalid/browser-blocked storage.
- Added Node VM regression coverage for the real inline app, demo control handlers and built page resources.
- PRD.md is absent; reviewed SOUL.md instead. Real phone/glasses rendering, camera/model accuracy, auth/payment placeholders and service-worker browser lifecycle remain unverified. Live pose inference still requires existing CDN/model downloads; demo uses no external scripts.

## 2026-11-02 — re-verify (claude, light pass)
- Verified: `npm test` (node --test) -> 18/18 pass. Nothing failing; no code changes.
- Committed hub-generated AGENTS.md / AUTOPILOT-HANDOFF.md / source-of-truth.htm / style-sheets/ that were untracked. Not pushed.
