---
project: glass-workout-form
hub: VRXR (GLASS range)
niche: exercise form feedback
stack: vanilla HTML/JS PWA (600x600 HUD), TensorFlow.js MoveNet pose estimation
platforms: [meta-glasses, glassapps, web]
stage: V3
updated: 2026-10-29
---

# Workout Form

> Written 2026-10-29 from SOUL.md, BRAND.md, STORE-LISTING.md, ISSUES.md, AGENTS.md, the code in `index.html` and `sound-cues.js`, and `GLASS/_research/GLASS-MARKET-2026-10.md`. The folder had no PRD or README before today. Anything not on disk is marked [NEED].

## 1. The vision - no constraints

You start a set and a quiet voice and a coloured edge in your sight tell you when the bar path drifts, when your knees cave, when your back rounds, before the rep ends, in time to correct it. It learns your proportions, your injuries and your goals, and it knows the difference between a bad rep and a different body. A coach could read its notes and agree with them. It works indoors or in a garage, on a phone propped anywhere or on glasses, and keeps nothing off your device.

**The one-sentence version:** A form check that lives in your line of sight, so you never turn your head to read it.

## 2. Best in class - the thing to beat

| | |
|---|---|
| Benchmark | Kemtai (camera-based AI exercise feedback) [NEED: verify against current store charts; `GLASS/_research` names only 'phone-companion / Frame' for this app and lists no leader] |
| Beat it on | Feedback while the hands are busy: a cue appears in the wearer's line of sight mid-set, with no screen to look at. Observable as time from fault to cue shown. |
| Do NOT copy | Large guided-programme libraries, live coaching video, social leaderboards, wearable heart-rate integration. |

## 3. What it is in one line

Real-time form cues and rep counts for six exercises on a smart-glasses display, from the camera, on your device.

## 4. Core loop / core job

Pick an exercise, start the camera, MoveNet finds body keypoints, joint angles are compared with the ideal for that exercise, and the HUD shows green, yellow or red with a short correction while a state machine counts reps. History and daily stats are stored locally.

Built (tests 18 of 18 pass): squat, deadlift, push-up, plank, lunge and curl; sound cues and vibration; ten interface languages (inline dictionaries); wellness disclaimer on the HUD ('estimates for general wellness; not medical advice').

**Explicitly out of scope for V1:** per-user calibration of ideal angles (open in ISSUES.md), multi-person detection, depth or side-view fusion, CSV export, cloud sync.

## 5. Monetisation

| Product | Type | Price | Grants |
|---|---|---|---|
| Free tier | free | none | 3 workouts |
| Workout Form Pro | subscription | [NEED: SOUL.md says $6.99 a month; the in-app paywall text says $0.99] | unlimited workouts |

Paywall and sign-in are placeholders. Onboarding must reach a first form check before any sign-up or paywall.

## 6. Milestones

Ladder: `D:\AV-HUB\HUB-DASHBOARD\milestones.json`. Unusual about this product:

- Camera-dependent: pose model scripts and weights load from a CDN at run time.
- Health-adjacent: wording stays at general wellness; no injury, treatment or safety claims.
- No Ray-Ban Display camera access is assumed; the realistic first test is a phone browser.

## 7. Human gates

- [ ] `GATE_DEVICE` - Ray-Ban Display and a phone: does MoveNet track a person at gym distance, are the angle thresholds sensible for each of the six exercises when checked by someone who coaches them, are the sound cues audible.
- [ ] `GATE_SUBMIT` - GlassApps account and submission (human only).
- [ ] `GATE_PAYMENTS` - live Stripe and Supabase keys in `.env` only; decide the price.

Record passes in `D:\AV-HUB\HUB-DASHBOARD\data\gates.json`.

## 8. Twelve-month promotional plan

| Month | Beat | Asset |
|---|---|---|
| 1 | launch (after device test and privacy page) | 30-second clip, 3 posts, screenshots from the device |
| 2 | first update from device-test findings | short capture and changelog post |
| 3 | New Year and spring training hooks | one themed short, no invented numbers or transformations |
| 6 | half-year note | which exercises were added and why |
| 12 | one-year note | what we learned |

**Evergreen angles:** cues in your line of sight; counts reps for you; on-device pose detection; honest about being an estimate.

## 9. Open questions

- Which price is right ($6.99 in SOUL.md, $0.99 in the app)?
- Who checks the angle thresholds? A qualified coach should review them before any claim about 'correcting' form.
- Google Analytics 4 loads without consent and `privacy-policy.html` does not mention it: remove it or disclose and gate it.
- Is the camera allowed and useful on the Ray-Ban Display at all, or is the phone the product?
