# glass-workout-form — Store asset prompts

Generated 2026-10-28. Features below were read in the actual source (`index.html`, `sound-cues.js`, `manifest.json`, `ISSUES.md`). Features not in the code are not described anywhere in this file.

## Device and HUD resolution

- **HUD viewport: 600×600.** Verified in code: `#app` is `max-width:600px` in `index.html`; `ISSUES.md` HIGH item "Test on Meta Ray-Ban browser (600x600 viewport)".
- **Device from code: Meta Ray-Ban** smart glasses (index meta description, keywords). Panel-native resolution is **unverified** — no code states it. Frames are composed at the verified 600×600 viewport.
- Scope honesty: the app does squat, deadlift, push-up, plank, lunge, curl pose analysis with rep counting and form feedback. It does not do leaderboards, multi-person detection, or AR depth work yet (LOW items open) — assets must not imply those.
- Wellness copy: on-image and asset words stay "estimates for general wellness; not medical advice" territory.

## Brand colours (verified from code, not just docs)

- Accent orange `#F97316` (theme colour, buttons, rep pill, skeleton points), background `#000` with `#0F172A` baseline in the manifest, white text; skeleton lines teal `rgba(0,212,170,.5)`; severity feedback green `#2ecc71` / amber `#f1c40f` / red `#e74c3c` chips.
- `BRAND.md` also carries a second line with teal accent from the parent template; the shipped code is **orange**. This file follows the code; `BRAND.md` should be tidied by a human.

## 1. App icon 1024×1024 (and 512×512)

- **File:** `store-art/generated/icon-1024.png` — **1024×1024** PNG (file exists; bak guard applies before overwriting). 512×512 = downscale (`icon-512.png` exists, unverified).
- **Shows:** dark `#0F172A` tile, orange `#F97316` abstract pose glyph (three joints and two limb lines forming a bent-knee silhouette, no extra text) with a thin teal skeleton-line tick beneath.
- **ComfyUI prompt (SDXL/Flux), 1:1, fixed seed e.g. 7:**
  - Positive: `flat vector app icon, dark navy square tile, bright orange abstract simplified human pose glyph made of connected joint dots and limb lines, thin teal skeleton stroke beneath, minimal smart-glasses HUD style, high contrast, crisp edges, centred`
  - Negative: `photo, gradients, bevels, real body photo, muscles detail, brand logos, trademarked names, watermark, background clutter`
  - Aspect: 1:1. Seed note: one seed per batch; never vary mid-set.
- Status: 1024 exists (unverified content), 512 exists.

## 2. HUD mock frames — 600×600 captures

All frames render from the real app; the code ships a demo path (`window.WORKOUT_DEMO === true`) that runs simulated angles without camera or TF.js, so these are **captures, not ComfyUI prompts**. Shots:

- **File:** `store-art/hud-frame-01-start.png`, **600×600**. **Start overlay.** Black screen: orange title "GLASS WORKOUT FORM", one-line description, orange "Enable Camera"/"Start demo" button, terms line.
  Capture: demo build (set `window.WORKOUT_DEMO`) open with fresh storage, screenshot before Start.
- **File:** `store-art/hud-frame-02-squat-good.png`, **600×600**. **Squat, good form.** Video-wrap with demo scene, exercise chips row (Squat active in orange), skeleton overlay (teal limb lines, orange joint points), green "Good form — Keep knees over toes, chest up" pill, rep pill "0".
  Capture: demo → choose Squat → click demo-top (open knee 175°) etc. to drive good state, screenshot.
- **File:** `store-art/hud-frame-03-warn.png`, **600×600**. **Mid-range warning.** Same view but amber feedback "Adjust position — Keep knees over toes, chest up" with rep pill mid-count.
  Capture: use demo-bottom (45°) within the warn margin band (35% margin per classifier), screenshot.
- **File:** `store-art/hud-frame-04-bad.png`, **600×600**. **Bad form cue.** Red "Fix your form — Keep back flat, bar close" pill on deadlift chip; demonstrates the bad-state sound is silent in a still, so show the haptic/sound iconography honestly (no fake vibration icons; the pill colour carries the meaning).
  Capture: break the ideal band (e.g. value far outside) via demo knee input, screenshot.
- **File:** `store-art/hud-frame-05-history.png`, **600×600**. **History/stats panel.** Top-right panel open: "Workout History" rows ("Squat 12r / 2s"), Today block reps/sets/time/workouts, Clear button.
  Capture: run a few simulated sets so loadHistory has rows, tap 📊, screenshot.

A single real capture rig (600×600 window, batched in one session) keeps font render consistent.

## 3. Lifestyle hero 1920×1080

- **File:** `store-art/generated/lifestyle-hero-1920x1080.png` — **1920×1080**.
- **Shows:** home-gym corner, athlete at top of a squat, slim display smart glasses; a small dark floating HUD pill with a white exercise chip row and an orange rep pill "8" hovers near the athlete. Render is a scene, and the severity logic is not implied as a callout (no red "Fix your form" on a model's own body).
- **ComfyUI prompt (16:9, seed note as §1):**
  - Positive: `photorealistic home gym scene, athletic person at the top of a squat, slim black smart glasses, small floating dark HUD pill showing a tiny exercise chip row and large orange numeral, restrained minimal interface, morning light, 35mm documentary, shallow depth of field`
  - Negative: `readable brand logos, trademarked eyewear names, watermark, red warning overlays on the model, extra limbs, text paragraphs`
  - Aspect: 16:9. Seed: same family as icon.
- Status pending.

## 4. Social card 1200×630

- **File:** `store-art/generated/social-card-1200x630.png` — **1200×630**.
- **Shows:** dark canvas, orange pose glyph (as §1), small lime/green-to-amber feedback chips sample, six-tiny-exercise-words strip from the real chip list (Squat · Deadlift · Push-up · Plank · Lunge · Curl). No pricing language (paywall remains a placeholder).
- **ComfyUI prompt:**
  - Positive: `flat minimal product graphic, dark navy, orange pose glyph large, small chip row with six sport words, high contrast, negative space, crisp typography`
  - Negative: `prices, ratings, logos, trademark names, photo textures, watermark`
  - Aspect: 1200×630 direct. Seed note: share family with §3.
- On-image words: exactly those six exercise names. Status pending.

## 5. Page hero 1600×900 (aeternusvita.io)

- **File:** `store-art/generated/page-hero-1600x900.png` — **1600×900**.
- **Shows:** wide layout: left = flat dark panel with the orange pose glyph and the six-word chip strip; right = home-gym lifestyle crop from §3. Headline space reserved; no baked text.
- **ComfyUI prompt:**
  - Positive: `wide flat editorial hero, dark navy left panel with oversized orange pose glyph and small word chip row, right half photographic home gym scene, thin orange accent rule, no headline text, high contrast`
  - Negative: `baked-in headlines, logos, trademark names, clutter, watermark`
  - Aspect: 16:9. Seed: same family.
- Status pending.

## Summary table

| Asset | Size | Prompt or capture | Status |
|---|---|---|---|
| icon-1024.png | 1024×1024 | ComfyUI prompt §1 | Exists (unverified content) |
| icon-512.png | 512×512 | Downscale of 1024 | Exists |
| hud-frame-01-start.png | 600×600 | Capture §2 (shot list) | Not captured |
| hud-frame-02-squat-good.png | 600×600 | Capture §2 | Not captured |
| hud-frame-03-warn.png | 600×600 | Capture §2 | Not captured |
| hud-frame-04-bad.png | 600×600 | Capture §2 | Not captured |
| hud-frame-05-history.png | 600×600 | Capture §2 | Not captured |
| lifestyle-hero-1920x1080.png | 1920×1080 | ComfyUI prompt §3 | Pending |
| social-card-1200x630.png | 1200×630 | ComfyUI prompt §4 | Pending |
| page-hero-1600x900.png | 1600×900 | ComfyUI prompt §5 | Pending |

Existing `hud-still.jpg`, `feature-graphic.jpg`, `ui-hero.png`, `og-image.png` are on disk; contents unverified this pass. No trademarked names in any prompt.

Human left: nothing publishable from this file alone; captures and generated graphics queue here, and sources stay subject to Stripe/Supabase placeholder state.
