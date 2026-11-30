# 3D Realism Roadmap — "make it look like Studley.ai"

> **Status:** Phase 1 ✓ (PR #88, tissue palette/UV bump/rim/vignette) · Phase 3 ✓ (PR #89, fact table + Auto rotate) ·
> Phase 2 ✓ + Phase 4 ✓ (heartbeat polish — see note below).
> Phase 2 note: baked at **runtime in `Mheart`** (cross-part occupancy-grid vertex AO + coronary groove tint)
> instead of `tools/build-heart.mjs`, because the Z-Anatomy source layers (`visceral.glb` etc.) are not in the repo.
> Phase 4 note: idle auto-rotate shipped as the Phase 3 `⟳ Auto rotate` button; heartbeat stays default-ON (it is
> CPU-trivial) with the existing ❤ tool as the pause control.

Reference: viral video of Studley.ai Human Body Atlas — realistic heart, dark studio
backdrop, pill labels with leader lines, right-side fact table (Function · Location ·
Size · Weight · Blood supply), Auto-rotate / Hide labels / Reset view controls.

**Licence-first rule stays: zero external assets. Everything below is procedural,
hand-authored, or derived from sources already in `docs/ASSET_LICENSES.md`.**

## 1. Why their heart looks real (anatomy of the screenshot)

| # | Ingredient | What it does |
|---|---|---|
| 1 | **Studio 3-point lighting** | warm key top-left, cool **rim light** on the silhouette, dim fill — object "pops" off the dark backdrop |
| 2 | **Wet-tissue PBR material** | saturated red albedo, low-roughness glossy patches (pericardium sheen), **clearcoat** = wet organ look |
| 3 | **Anatomical silhouette** | correct vessel tubes (aorta, pulmonary trunk) and chamber bulges |
| 4 | **Depth cues** | dark crevices between chambers (AO), soft contact shadow, radial vignette |
| 5 | **Presentation** | centered floating object, pill labels + leader lines, structured **fact table**, auto-rotate |

## 2. Gap analysis — our heart vs theirs

Our geometry is **already the same class as theirs**: `tools/build-heart.mjs` extracts
real anatomy (Z-Anatomy layers → weld → Meshopt → Draco → `assets/heart/heart.glb`,
362 KB, parts manifest `parts.json`). So the gap is almost **not geometry**:

| Ingredient | Studley | Ours now | Verdict |
|---|---|---|---|
| Geometry | anatomical | Z-Anatomy-derived, per-part (chambers, valves, coronaries, aorta…) | ✅ parity |
| Materials/UVs | textured PBR | GLB has POSITION+NORMAL only — **no UVs, no materials** | ❌ biggest gap |
| Lighting | studio rig + env | default lights, no environment | ❌ |
| Backdrop | dark radial + vignette | dark theme only | ⚠️ |
| Labels + leader lines | pill + line | label system + overlap-avoiding leader lines exist (`ef()`/`kx()`) | ✅ |
| Fact table | right-side rows | info popup `Rt()` / hud — prose, not table | ⚠️ upgrade |
| Controls | Auto rotate · Hide labels · Reset | `#resetv` exists, labels toggle exists, auto-rotate in controls but no visible button | ⚠️ parity |
| Motion | (video: rotate) | guided steps + camera easing | ✅ |

**Conclusion: ~70% of the perceived realism gap is LIGHTING + MATERIAL, not meshes.**

## 3. The idea — 4 phases (biggest ROI first)

### Phase 1 — Studio lighting + wet-tissue material (no asset changes, biggest jump)
1. **Per-group `MeshPhysicalMaterial`** assigned at load in `Mheart()` by part group
   (`parts.json` groups: chamber / valve / artery / vein / coronary / bone / lung / airway):
   - chambers: albedo `#8e1f1f`, roughness ≈0.38, **clearcoat 0.55**, clearcoatRoughness 0.35, sheen reddish
   - arteries: brighter `#b32828`; veins: dusky `#6d3b52`; coronaries: fat-groove tint `#d8b25a` mixed red
   - valves: pale pink `#d9a3a3` smooth; bones ivory rough; lungs soft pink rough
2. **Triplanar procedural detail** (GLB has no UVs → skip UVs entirely): patch
   `onBeforeCompile` to add world-space value-noise → mottled albedo + roughness
   variation (one hash, ~10 lines, mobile-cheap, zero textures).
3. **Studio environment**: build a hand-coded mini "light box" scene (3 emissive
   planes in a dark room) → `PMREMGenerator.fromScene()` once → `scene.environment`.
   Gives real specular reflections on clearcoat. (No RoomEnvironment import needed —
   fully hand-authored, ~30 lines.)
4. **3-point rig**: warm key (upper-left), cool rim (behind-right — the screenshot's
   bright edge), low fill; `ACESFilmicToneMapping`, exposure ≈1.1.
5. **Contact shadow**: one blurred radial-gradient disc plane under the model
   (cheap, no shadow maps) + CSS radial vignette behind `#stage`.

### Phase 2 — Geometry detail bake (in `tools/build-heart.mjs`)
1. **Vertex-color AO/curvature bake**: darken concave crevices (between ventricles,
   under vessel roots) → vertex colors in the GLB. Reads as instant cavity depth.
2. Group-based vertex tint rules (coronary fat in the sulci, valve pallor).
3. Optional: simple per-part spherical/cylindrical **UV generation** so a future
   texture slot exists (still unused until a procedural texture is warranted).

### Phase 3 — Presentation parity (UI)
1. **Fact table panel**: extend label metadata (`lb()` in `Mheart`) with
   `facts: [[Function,…],[Location,…],[Size,…],[Blood supply,…]]` → render a real
   `<table>` in `#info` on part select — exactly the screenshot's right panel.
   Data: short EN + HI rows, sourced from the existing lesson content.
2. **Stage toolbar**: `⟳ Auto rotate` · `🏷 Hide labels` · `⟲ Reset view` in one row
   (reset + label toggle already exist; wire auto-rotate to OrbitControls
   `autoRotate` + `autoRotateSpeed ≈0.8`).
3. **Backdrop**: radial gradient + vignette behind canvas (CSS only), object
   centered with breathing room like the video.

### Phase 4 — Motion (the "wow")
1. Idle **auto-rotate** (opt-in, default off on low-end).
2. **Heartbeat**: subtle systole/diastole — ventricle groups scale 1.0→1.04→1.0 at
   ~72 BPM with phase offset + slight root rotation; pauseable; only when heart
   model is active. (Chambers are separate nodes → no morph targets needed.)
3. Keep guided steps/camera easing as the teaching layer.

## 4. Perf & quality guardrails

- Mobile-first: DPR cap 2, triplanar = single hash, no SSAO/bloom in v1
  (vignette + vertex AO fake it), `heart_lo.glb` stays the level<2 path.
- Budget: Phase 1 touches only `Mheart`/stage init (~1 file) + tiny CSS;
  Phase 2 regenerates GLB via existing `tools/build-heart.mjs` chain.
- All 13 test scripts must stay green; PWA precache grows only by CSS lines.

## 5. Suggested order of attack

`Phase 1 (light+material) → Phase 3 (toolbar+table) → Phase 4 (heartbeat) → Phase 2 (bake)`
— because1+3 deliver the screenshot's look without touching the asset pipeline;
Phase 2 last (regenerates GLBs, needs visual QA round-trip).
