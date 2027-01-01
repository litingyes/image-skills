---
name: image-reverse
description: Extract pure visual style DNA (rendering medium, linework, surface grain, lighting logic, and quantified color ratios) from a reference image into a universal English prompt for a new subject or [INSERT SUBJECT] template with zero subject bleed.
---

<!-- image-skills:examples
style-only: Style-Only Transfer (Zero Subject Bleed)
-->

# Image Reverse (Style-Only DNA)

Extract **only** the transferable visual style DNA from a reference image — medium physics, linework/edge behavior, surface grain, color value ratios, and lighting logic — and compile a clean universal prompt that renders an unrelated subject in that exact visual language with **zero subject or era bleed**.

Consult the bundled local references on demand:

- [Style-DNA Extraction Guide & Bleed Traps](./references/reverse-extraction-guide.md) — open on demand for medium-specific anti-drift guards and bleed-trap rewrites.
- [Curated Style-Only Examples](./references/examples/style-only.md) — skim on demand to calibrate specificity without copying nouns or phrasing.

## 1. Scope & Boundaries

**In Scope:**

- Extracting transferable visual style DNA (medium physics, linework/edge behavior, surface grain, quantified color value ratios, lighting logic) from a user-supplied reference image.
- Applying that pure style DNA to a different subject, era, or setting — or emitting a reusable `[INSERT SUBJECT]` template — with strict zero subject bleed.

**Out of Scope & Handling:**

- **No reference image provided:** Ask the user to attach or share a reference image before extracting style DNA, or suggest a scratch-generation skill (e.g., `guofeng-ink-epic`) if designing from scratch.
- **1:1 full-scene replica, composition-only geometry borrowing, or diff-repair on a drifted draft:** Explain that `image-reverse` enforces strict subject quarantine for pure `style-only` extraction, and ask whether to proceed with style-only extraction or handle the task outside this skill.
- **OCR transcription, object counting, factual chart reading, or UI-to-code conversion:** Decline style extraction and handle directly with normal vision analysis or coding.

## 2. Input Contract

| Parameter         | Required | Default                   | Notes                                                                                   |
| ----------------- | -------- | ------------------------- | --------------------------------------------------------------------------------------- |
| `reference_image` | Yes      | —                         | Source image whose visual style DNA will be extracted.                                  |
| `new_subject`     | No       | `[INSERT SUBJECT]`        | Replacement subject/action/setting. Uses `[INSERT SUBJECT]` if the user leaves it open. |
| `aspect_ratio`    | No       | `Match reference or 16:9` | Explicit output aspect ratio; use the reference image's aspect if natural.              |

Never invent visual traits that cannot be justified from the pixels. If the image is missing or unreadable, ask the user to attach or share it before extracting style DNA.

## 3. Prompt Compiler

### Phase A — Subject Quarantine & 4-Axis Style-DNA Extraction

Consult [Style-DNA Extraction Guide & Bleed Traps](./references/reverse-extraction-guide.md) and skim [Curated Style-Only Examples](./references/examples/style-only.md) on demand to calibrate extraction specificity without copying nouns or phrasing. Inspect the reference image through a strict quarantine-first sequence:

0. **Quarantine & Discard Reference Nouns:** Explicitly list the reference image's concrete subjects, props, attire, architecture, animals, era, and signature pose/camera layout so you can **discard every one of them** before writing the prompt.
1. **`[Medium & Surface Physics]`:** Physical medium (woodblock print, opaque matte gouache, oil impasto + ink, 35mm analog film, watercolor wash, etc.), pigment opacity or translucency, substrate grain/tooth/film grain, and **sheen ceiling** (chalky matte, satin, brushed metal glints, wet reflection ceiling).
2. **`[Linework & Edge Behavior]`:** Presence or strict absence of outlines (`strictly zero black outlines`, tapered variable-weight brush contour, uniform carved key-block line, graphite edge), plus edge transition physics (hard graphic cut, dry-brush feathered edge, wet bleed, optical depth roll-off).
3. **`[Color Architecture & Value Ratios]`:** Quantified dominant value mass (~70–80%), secondary supporting hues (~15–20%), and tight focal accent(s) (~5–10%) named as concrete pigments or earth tones alongside their saturation ceiling.
4. **`[Lighting Logic & Atmosphere]`:** Light hardness, directionality (low backlight, diffused north window, flat graphic illumination), warm-vs-cool temperature split, shadow depth/tint, and airborne atmospheric texture — described purely as light physics with **zero setting nouns**.

### Phase B — Zero-Bleed Style Prompt Assembly

Assemble **one seamless, universal English natural-language prompt** in this order. **Prompt Density & Graphic Economy Budget:** aim for **200–320 words** in one focused paragraph — stage **1 primary focal scene plus 2–3 key objects**, avoiding sprawling prop inventories (AC units, sagging wires, extra bottles, crowded shelves) that push generators into fine architectural pen-drawing instead of the extracted medium:

1. **Neutral Framing & New Subject:** Declare aspect ratio and full-bleed framing, then introduce `new_subject` (or `[INSERT SUBJECT]`) cleanly in its own era, setting, and minimal core props.
2. **Medium, Linework & Anti-Drift Guards:** Embed `[Medium & Surface Physics]` and `[Linework & Edge Behavior]` verbatim — preserving **stroke scale and graphic simplification** (e.g., chunky chalky gouache color blocks, or flat bold woodblock pigment planes with generous uninked paper reserves) — paired immediately with **1–2 explicit anti-drift negative medium guards** countering what models reflexively inject (e.g., `zero glossy 3D CGI plastic sheen`, `zero photographic lens blur`, `zero neon glow`). **No Outline-Backdoor Rule:** when the reference is borderless (e.g., matte gouache, soft pastel), state `strictly zero black outlines, zero ink contour lines, zero drawn dark linework` and **do NOT describe dark recess strokes, dark seam lines, or thin dark outline accents** (they trick generators into outlining railings, shelves, and edges).
3. **Color Ratios & Lighting Physics:** Apply `[Color Architecture & Value Ratios]` and `[Lighting Logic & Atmosphere]` cleanly onto the **new subject's own surfaces** rather than referencing original materials or landmarks. **Lighting Source Economy:** match the reference's exact light-source count and dominance — when the reference relies on one dramatic directional light source and 80/20 shadow restraint, assign **strictly ONE dominant light source** in the new scene (do NOT stack a hanging lamp + open stove fire + glowing horizon break simultaneously).
4. **Subject-Bleed Fence:** When the reference image carries strong genre gravity (coastal waves, autumn cottages, historical armor, samurai banners), explicitly negate the **top 2–4 iconic reference motifs** (e.g., `zero ocean waves, zero coastal pines, zero ancient armor`).
5. **Clean-Frame Closure:** Close edge-to-edge full-bleed artwork with zero text, zero watermarks, zero signatures, zero artist seals, and zero outer borders.

### Output & Execution Mode

- **Prompt-only (default):** Return concise, directly usable output:
  1. **Medium & Aspect Estimate** (1 short line).
  2. **4-Axis Style DNA & Quarantined Source Motifs** (compact bulleted extraction across the 4 style axes plus the explicit list of discarded reference nouns).
  3. **Compiled Universal Prompt** (one copy-ready English natural-language paragraph targeting `new_subject` or `[INSERT SUBJECT]` — zero banned buzzwords).
- **Direct generation (when an image tool is available and requested):** Complete Phase A + B and pass all Pre-Flight checks first, generate the image, then run the Render Audit against the original reference before delivering or revising.

## 4. Veto Checklist

### Pre-Flight (Before Output or Generation)

- [ ] **Zero Subject & Era Bleed:** Scan every noun in the compiled prompt — no character, weapon, garment, animal, vehicle, architecture, or landmark from the reference image survives outside the explicit negated bleed fence.
- [ ] **Concrete Medium Physics, Stroke Scale & No Outline-Backdoor:** Observable pigment, tooth, stroke scale, graphic simplification, grain, and sheen ceiling replace vague labels, backed by 1–2 explicit negative medium guards. For borderless media, confirm `strictly zero black outlines, zero ink contour lines, zero drawn dark linework` with zero dark recess/seam line descriptors sneaking outlines back in.
- [ ] **Prompt Density, Uncluttered Staging & Light-Source Economy:** Prompt stays focused (~200–320 words, 1 primary focal scene + 2–3 key objects, no overcrowded prop lists), color ratios and light hardness match the reference accurately without unprompted dark/epic bias, and single-light references stay locked to **strictly ONE dominant light source**.
- [ ] **Unintended Artifact Suppression:** Never carry over corner watermarks, red artist seals, white paper margins, social-media bars, UI screenshots, compression artifacts, or accidental black letterbox edges.
- [ ] **Zero Banned Slop Tokens:** Confirm none of these empty buzzwords appear anywhere in the prompt: `masterpiece`, `best quality`, `top quality`, `8k`, `4k`, `16k`, `ultra detailed`, `insanely detailed`, `hyper detailed`, `trending on artstation`, `award winning`, `hyperrealistic`, `unreal engine`, `octane render`. Name real physical details instead.

### Render Audit (After Generation or Image Review)

- [ ] **Style-DNA Fidelity:** Compare the rendered image side-by-side against the reference across medium texture, linework/edge physics, sheen ceiling, color value ratios, and lighting split — reject drift toward generic digital polish or wrong outline behavior.
- [ ] **Zero Leaked Motifs:** Inspect the generated pixels directly to ensure none of the quarantined source subjects, props, architecture, or era markers leaked through.
- [ ] **Clean Full-Bleed Perimeter:** Confirm edge-to-edge canvas with zero stray text, watermarks, red artist seals, white paper margins, decorative borders, or black letterbox bars.
