> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Slice 10 Asset Mapping

Production assets copied from `_build/source-assets/` into
`public/assets/be-intent/` and `public/assets/other-design-work/`.

## Be Intent

| Source file | Production file | Use |
|---|---|---|
| `jfyvfs6B6g0QVmHC4mfkQVGup7U.png` | `be-intent/choose-my-day-app.png` | Choose My Day app — mood wheel + redesigned card-based variant |
| `IPXzcyH2LS7f0qDjWOiDlr2E18A.png` | `be-intent/choose-my-day-final.png` | Choose My Day web final laptop mockup — held in reserve, currently unused in renderer |
| `wAT3USi5gxIHdbbsyuhOSRzsvM.webp` | `be-intent/to-do-lists.png` | To Do List priorities + Later tab across desktop and mobile |
| `zCqUhEurETYDfSFlipU6KoDPPI.png` | `be-intent/web-nav-redesign.png` | Web navigation redesign before/after |
| `eciNribLrMkW6ol40ZJ5thP4vPI.webp` | `be-intent/other-features.png` | Other Be Intent features — Notifications, My Intents, Rate My Day |

Source files `wAT3USi5gxIHdbbsyuhOSRzsvM.webp` and
`eciNribLrMkW6ol40ZJ5thP4vPI.webp` carry `.webp` extensions but contain PNG
data — they were renamed to `.png` so the response Content-Type matches the
actual bytes.

`choose-my-day-final.png` is staged for use if Be Intent grows a hero or
secondary artifact. The renderer currently leans on the app screen as the
primary Choose My Day artifact.

## Other Design Work

| Source file | Production file | Use |
|---|---|---|
| `DV2Xj0WpCukInZdzVCPVeU1fsE.gif` | `other-design-work/motion-reel.gif` | Animation and motion graphics reel |
| `XpzwFLHOTFyiNTzgPGvZucMPzqI.webp` | `other-design-work/me-quest-collage.webp` | M.E. Quest brand collage |
| `XbRoWNRXocxNfpsseFa7yLQO8.webp` | `other-design-work/up-education-rebrand.webp` | UP Education rebrand materials |
| `6w1NAIKnqgERKwMGIhhO9Vln1I.webp` | `other-design-work/campbell-institute-prospectus.png` | Campbell Institute Prospectus 2019 print spread |

Source file `6w1NAIKnqgERKwMGIhhO9Vln1I.webp` carries a `.webp` extension
but contains PNG data — renamed to `.png`.

## OG previews

| Path | Note |
|---|---|
| `public/og/be-intent.png` | Placeholder duplicate of `southern-cross.png` — replace with a route-specific 1200×630 image before launch |
| `public/og/other-design-work.png` | Placeholder duplicate of `house-of-travel.png` — replace with a route-specific 1200×630 image before launch |

## Files not migrated

| Source file | Reason |
|---|---|
| `c0DiVMYu0Imt4UhFXexomakaRkQ.png` | Choose My Day web before/after — superseded by the app artifact in the renderer; available in `_build/` if a second Choose My Day artifact is wanted later |
| `rb9i8Hrm1rlzSZAgiQul04GSiXY.webp` | Lower-resolution duplicate of `eciNribLrMkW6ol40ZJ5thP4vPI.webp` |
| `XxVvQ16TjY78X521J4OwlNlmcdQ.png` | Already in use as the homepage Be Intent card preview; case study uses dedicated artifacts |
| `vAGSSlP6NsPxtCP8C2iu32L9iJA.png` | Atmospheric Be Intent brand image — not needed by the current Other Design Work layout |
