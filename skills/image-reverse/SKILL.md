---
name: image-reverse
description: Reverse-engineer any reference image into a clean, reusable universal natural-language prompt, decouple subject from style or composition, and iteratively refine a generated replica against the original image using a Preserve-List and surgical Delta Patch loop. Use whenever the user shares a reference image and wants to extract its prompt, recreate it faithfully, borrow only its visual style/lighting/medium or composition for a new subject, or diagnose and fix visual drift between a replica attempt and its reference.
---

<!-- image-skills:shared
primitives/camera-framing.md
primitives/dramatic-lighting.md
primitives/composition-depth.md
veto-checklists/universal-anti-slop.md
-->

<!-- image-skills:examples
full-replica: Full-Replica Extraction (Cross-Medium)
style-only: Style-Only Transfer (Zero Subject Bleed)
composition-only: Composition-Only Geometry Lock
diff-revision: Surgical Diff-Revision Loops
-->

# Image Reverse

Deconstruct a reference image into clean, decoupled visual building blocks so the user can faithfully recreate it, transfer **only** its style or composition to an unrelated subject, or repair a drifting replica in minimal surgical turns.

Consult the bundled references as needed:

- [Camera & Framing](./references/shared/primitives/camera-framing.md)
- [Dramatic Lighting](./references/shared/primitives/dramatic-lighting.md)
- [Composition & Depth](./references/shared/primitives/composition-depth.md)
- [Universal Anti-Slop Veto](./references/shared/veto-checklists/universal-anti-slop.md)
- [Reverse Extraction Rubric & Bleed Traps](./references/reverse-extraction-guide.md)
- [Curated Examples Index (10 worked cases — load 1 matching mode only)](./references/examples/INDEX.md)

## 1. Trigger & Anti-Trigger

**Trigger when** the user:

- Supplies a reference image and asks for its image generation prompt or visual breakdown.
- Wants to extract **only** the art style, rendering medium, color palette, or lighting mood to apply to a different subject.
- Wants to borrow **only** the camera angle, framing, and spatial composition for a new scene or style.
- Supplies **both** a reference image and a generated replica attempt to fix drift, mismatch, or missing fidelity.

**Do NOT trigger when** the user:

- Wants to generate a new scene from scratch with no reference image (route to the matching scenario/style skill instead, such as `guofeng-ink-epic`).
- Asks for image OCR transcription, object counting, UI code extraction, or factual chart reading rather than prompt reconstruction.

## 2. Input Contract

| Parameter         | Required | Default        | Notes                                                                                                     |
| ----------------- | -------- | -------------- | --------------------------------------------------------------------------------------------------------- |
| `reference_image` | Yes      | —              | Source image provided by the user to analyze and decompose.                                               |
| `mode`            | No       | `full-replica` | One of `full-replica`, `style-only`, or `composition-only`. Infer automatically from the user's phrasing. |
| `new_subject`     | No       | —              | Replacement subject/action for `style-only` or `composition-only`. Use `[INSERT SUBJECT]` if omitted.     |
| `replica_attempt` | No       | —              | Second image showing a generated try; supplying this activates the **Diff-Revision Loop** below.          |

Never invent visual details that cannot be justified from the image. If the image is missing or unreadable, ask the user to attach or share it before attempting extraction.

## 3. Prompt Compiler

### Phase A — 5-Track Visual Decomposition

Before assembling any prompt, consult [Curated Examples Index](./references/examples/INDEX.md) and read **only the single example file** matching the active mode (`full-replica.md`, `style-only.md`, `composition-only.md`, or `diff-revision.md`). Always inspect the reference image across five strictly separated tracks:

1. **`[Subject & Action]`:** Who/what is depicted, age/build/proportions, exact pose, gaze vector, facial expression, garments, held props, and immediate action.
2. **`[Composition & Camera]`:** Aspect ratio estimate, shot scale, camera height/angle, lens foreshortening or compression, foreground/midground/background depth layers, leading lines, and negative-space placement.
3. **`[Medium & Rendering]`:** Core visual medium (ink + impasto painting, photography, watercolor, linocut, gouache, etc.), edge hardness, stroke direction and thickness, surface grain/noise, line-weight variation, and explicit contrast cues preventing drift (e.g., matte brushed strokes rather than glossy plastic sheen).
4. **`[Lighting & Atmosphere]`:** Primary light direction, hardness, color temperature, shadow depth and fill temperature, rim light placement, and airborne media (dust, mist, rain streaks, volumetric beams).
5. **`[Color Palette & Materials]`:** Dominant value mass (approx. 70–80%), secondary supporting hues, tight focal accent color(s), and physical material responses (weathered bronze, raw linen, damp stone, translucent skin, dry pigment).

### Phase B — Mode Assembly

Assemble **one clean, universal English natural-language prompt** according to the selected mode:

- **`full-replica`:** Merge all 5 tracks smoothly into one cohesive prompt (`Composition & Camera` → `Subject & Action` → `Depth Planes` → `Medium & Rendering` → `Lighting & Atmosphere` → `Color Palette & Materials` → `Clean-Frame Closure`). Skip visible text/watermarks unless the user explicitly asks to preserve readable lettering.
- **`style-only`:** **Sever every noun** from `[Subject & Action]` and specific setting props/architecture (no leaking a warrior's sword, horse, or canyon into a prompt for a teacup or cyberpunk alley). Insert `new_subject` (or `[INSERT SUBJECT]`) cleanly, then lock `[Medium & Rendering]`, `[Lighting & Atmosphere]`, and `[Color Palette & Materials]` verbatim as physical visual instructions.
- **`composition-only`:** Keep `[Composition & Camera]` geometry, relative subject scale, focal placement, gaze direction, angle, lens distortion, and depth-plane blocking intact. Replace subject nouns, props, rendering medium, and palette cleanly with the user's new content (or neutral placeholders).

### Phase C — Diff-Revision Loop (When `replica_attempt` Is Provided)

Rewriting an entire prompt when fixing a close miss introduces fresh drift elsewhere. Run a strict surgical loop instead:

1. **Lock `Preserve-List` (3–5 Elements):** Identify 3 to 5 specific visual properties in `replica_attempt` that already match `reference_image` accurately (e.g., camera angle, facial likeness energy, crimson ribbon motion arc, rough oil sky strokes). Keep these clauses verbatim in the revised prompt.
2. **Isolate Top 1–3 Deltas:** Name only the highest-impact visible discrepancies between `replica_attempt` and `reference_image` — check framing/scale first, then medium texture (e.g., smooth airbrush vs dry ink line), lighting contrast ratio, palette temperature balance, and silhouette/proportion.
3. **Emit Surgical `Delta Patch`:** List exact `Before -> After` clause replacements targeting only those 1–3 deltas, then provide the updated complete prompt with every `Preserve-List` phrase untouched.

### Output Format

- **Mode & Aspect Estimate** (1 short line).
- **Extracted Tracks** (compact bulleted 5-track breakdown, marking stripped tracks in `style-only` / `composition-only`).
- **Compiled Prompt** (one copy-ready English natural-language paragraph — universal, zero banned buzzwords).
- **If in Diff-Revision:** `Preserve-List` (3–5 bullets) + `Delta Patch` (`Before -> After`, max 3 edits) + updated full prompt.

## 4. Veto Checklist

Verify before delivering the prompt or revision:

- [ ] **Zero Subject Bleed (`style-only`):** Scan every noun in the compiled prompt — no character, weapon, garment, animal, or landmark from the reference image leaks into the style transfer.
- [ ] **Concrete Physics Over Labels:** Replace lazy shorthand ("nice lighting", "cool painting", "vintage vibe") with observable traits (line taper, pigment grain, low-angle rim light, matte cloth, warm-cool shadow split).
- [ ] **Exact Mode Alignment:** `full-replica` preserves identity and scene; `style-only` transfers visual DNA only; `composition-only` transfers geometry and depth planes only.
- [ ] **Preserve-List Integrity (Diff-Revision):** Every element declared in `Preserve-List` stays untouched in the patched prompt; at most 3 targeted deltas are modified per turn.
- [ ] **Unintended Artifact Suppression:** Do not copy corner watermarks, social-media bars, compression noise, UI screenshots, or accidental black letterbox edges from the reference image.
- [ ] **Zero Slop Tokens:** Confirm no banned buzzwords from [Universal Anti-Slop Veto](./references/shared/veto-checklists/universal-anti-slop.md) appear anywhere in the prompt.
