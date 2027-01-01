---
name: image-reverse
description: Extract pure visual style DNA (rendering medium, linework and edge physics, surface grain, lighting logic, and quantified color ratios) from any reference image into a clean, reusable universal English natural-language prompt for a new subject or [INSERT SUBJECT] template with zero subject or layout bleed. Use whenever the user shares a reference image and wants to extract, bottle, or transfer ONLY its art style, texture, palette, or lighting mood onto an unrelated subject.
---

<!-- image-skills:shared
veto-checklists/universal-anti-slop.md
-->

<!-- image-skills:examples
style-only: Style-Only Transfer (Zero Subject Bleed)
-->

# Image Reverse (Style-Only DNA)

Extract **only** the transferable visual style DNA from a reference image — medium physics, linework/edge behavior, surface grain, color value ratios, and lighting logic — and compile a clean universal prompt that renders an unrelated subject in that exact visual language with **zero subject or era bleed**.

Consult the bundled references as needed:

- [Universal Anti-Slop Veto](./references/shared/veto-checklists/universal-anti-slop.md)
- [Style-DNA Extraction Guide & Bleed Traps](./references/reverse-extraction-guide.md)
- [Curated Examples Index (style-only worked cases)](./references/examples/INDEX.md)

## 1. Trigger & Anti-Trigger

**Trigger when** the user:

- Supplies a reference image and asks to extract **only** its art style, rendering medium, brushwork, grain, color palette, or lighting mood.
- Wants to apply a reference image's visual look to a **different subject**, era, or setting without leaking original characters, props, or landmarks.
- Wants a reusable `[INSERT SUBJECT]` style-template prompt derived from an attached reference image.

**Do NOT trigger when** the user:

- Wants to generate a new scene from scratch with no reference image (route to the matching scenario/style skill instead, such as `guofeng-ink-epic`).
- Asks for a 1:1 full-scene replica copying the original subject, characters, costume, and props verbatim.
- Asks for composition-only or camera-geometry-only borrowing while discarding the reference medium and palette.
- Asks for diff-revision defect repair on a drifted generated draft compared against a target image.
- Asks for OCR transcription, object counting, UI code extraction, or factual chart reading.

## 2. Input Contract

| Parameter         | Required | Default                   | Notes                                                                                   |
| ----------------- | -------- | ------------------------- | --------------------------------------------------------------------------------------- |
| `reference_image` | Yes      | —                         | Source image whose visual style DNA will be extracted.                                  |
| `new_subject`     | No       | `[INSERT SUBJECT]`        | Replacement subject/action/setting. Uses `[INSERT SUBJECT]` if the user leaves it open. |
| `aspect_ratio`    | No       | `Match reference or 16:9` | Explicit output aspect ratio; use the reference image's aspect if natural.              |

Never invent visual traits that cannot be justified from the pixels. If the image is missing or unreadable, ask the user to attach or share it before extracting style DNA.

## 3. Prompt Compiler

### Phase A — Subject Quarantine & 4-Axis Style-DNA Extraction

First read [Curated Examples Index](./references/examples/INDEX.md) and consult [`style-only.md`](./references/examples/style-only.md) to calibrate extraction specificity without copying nouns. Inspect the reference image through a strict quarantine-first sequence:

0. **Quarantine & Discard Reference Nouns:** Explicitly list the reference image's concrete subjects, props, attire, architecture, animals, era, and signature pose/camera layout so you can **discard every one of them** before writing the prompt.
1. **`[Medium & Surface Physics]`:** Physical medium (woodblock print, opaque matte gouache, oil impasto + ink, 35mm analog film, watercolor wash, etc.), pigment opacity or translucency, substrate grain/tooth/film grain, and **sheen ceiling** (chalky matte, satin, brushed metal glints, wet reflection ceiling).
2. **`[Linework & Edge Behavior]`:** Presence or strict absence of outlines (`strictly zero black outlines`, tapered variable-weight brush contour, uniform carved key-block line, graphite edge), plus edge transition physics (hard graphic cut, dry-brush feathered edge, wet bleed, optical depth roll-off).
3. **`[Color Architecture & Value Ratios]`:** Quantified dominant value mass (~70–80%), secondary supporting hues (~15–20%), and tight focal accent(s) (~5–10%) named as concrete pigments or earth tones alongside their saturation ceiling.
4. **`[Lighting Logic & Atmosphere]`:** Light hardness, directionality (low backlight, diffused north window, flat graphic illumination), warm-vs-cool temperature split, shadow depth/tint, and airborne atmospheric texture — described purely as light physics with **zero setting nouns**.

### Phase B — Zero-Bleed Style Prompt Assembly

Assemble **one seamless, universal English natural-language prompt** in this order:

1. **Neutral Framing & New Subject:** Declare aspect ratio and full-bleed framing, then introduce `new_subject` (or `[INSERT SUBJECT]`) cleanly in its own era, setting, and props.
2. **Medium, Linework & Anti-Drift Guards:** Embed `[Medium & Surface Physics]` and `[Linework & Edge Behavior]` verbatim, paired immediately with **1–2 explicit anti-drift negative medium guards** countering what models reflexively inject (e.g., `strictly zero black outlines`, `zero glossy 3D CGI plastic sheen`, `zero photographic lens blur`, `zero neon glow`).
3. **Color Ratios & Lighting Physics:** Apply `[Color Architecture & Value Ratios]` and `[Lighting Logic & Atmosphere]` cleanly onto the **new subject's own surfaces** rather than referencing original materials or landmarks.
4. **Subject-Bleed Fence:** When the reference image carries strong genre gravity (coastal waves, autumn cottages, historical armor, samurai banners), explicitly negate the **top 2–4 iconic reference motifs** (e.g., `zero ocean waves, zero coastal pines, zero ancient armor`).
5. **Clean-Frame Closure:** Close edge-to-edge full-bleed artwork with zero text, zero watermarks, zero signatures, zero artist seals, and zero outer borders.

### Output Format

Return concise, directly usable output:

1. **Medium & Aspect Estimate** (1 short line).
2. **4-Axis Style DNA & Quarantined Source Motifs** (compact bulleted extraction across the 4 style axes plus the explicit list of discarded reference nouns).
3. **Compiled Universal Prompt** (one copy-ready English natural-language paragraph targeting `new_subject` or `[INSERT SUBJECT]` — zero banned buzzwords).

## 4. Veto Checklist

Verify before delivering the extracted prompt:

- [ ] **Zero Subject & Era Bleed:** Scan every noun in the compiled prompt — no character, weapon, garment, animal, vehicle, architecture, or landmark from the reference image survives outside the explicit negated bleed fence.
- [ ] **Concrete Medium Physics + Anti-Drift Guard:** Observable pigment, tooth, stroke, grain, and sheen ceiling replace vague labels ("cool style", "painterly vibe"), backed by 1–2 explicit negative medium guards.
- [ ] **Quantified Palette & Light Fidelity:** Dominant value mass, supporting hues, focal accent cap, light direction/hardness, and shadow tint match the reference accurately without inheriting dark-epic bias unless present in the source image.
- [ ] **Unintended Artifact Suppression:** Never carry over corner watermarks, red artist seals, white paper margins, social-media bars, UI screenshots, compression artifacts, or accidental black letterbox edges.
- [ ] **Zero Slop Tokens:** Confirm none of the banned buzzwords from [Universal Anti-Slop Veto](./references/shared/veto-checklists/universal-anti-slop.md) appear anywhere in the prompt.
