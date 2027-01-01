---
name: guofeng-3d-cg
description: Compile universal 16:9 stylized semi-realistic 3D Chinese fantasy CG prompts and audits — porcelain-SSS faces paired with tactile realistic silk, filigree, feather, and fur, dramatic backlit chiaroscuro, dappled light, wispy rim glow, and dreamy optical halation with zero text.
---

<!-- image-skills:examples
mythic-spirits: Mythic Spirits & Fauna
dunhuang-celestial: Dunhuang Celestial & Ribbons
folklore-festive: Folklore, Heritage & Regalia
-->

<!-- image-skills:validate
no-visible-text
-->

# Guofeng 3D CG

Generate luminous, atmospheric, full-bleed character frames in the style of next-generation **stylized semi-realistic 3D Chinese fantasy CG**. Fuse **slender young-adult porcelain-SSS facial modeling** with **physically tactile, realistic fabrics, filigree metalwork, feathers, fur, and translucent lanterns**, sculpted by **dramatic backlit chiaroscuro**, dappled canopy sun or molten firelight, razor-thin wispy hair rim glow, and dreamy optical halation — never Pixar/cartoon 3D proportions, flat cel-shaded anime, oily plastic doll skin, flat overcast studio grey, or real-life cosplay photography.

Consult the bundled local references on demand:

- [Guofeng 3D CG Visual Lexicon](./references/guofeng-3d-lexicon.md) — open on demand for material-contrast physics, cinematic optics, anti-clone BJD facial archetypes, chiaroscuro mood presets, and enveloping motif staging.
- [Curated Examples Index](./references/examples/INDEX.md) — open **at most 1 matching group file** on demand to calibrate pacing and specificity without copying props verbatim.

## 1. Scope & Boundaries

**In Scope:**

- Stylized semi-realistic 3D Chinese fantasy, mythic spirit, Dunhuang celestial, and heritage folklore character art (`mythic-spirits`, `dunhuang-celestial`, `folklore-festive`).
- Material-contrast rendering pairing slender late-teen / young-adult satin-porcelain subsurface-scattered (SSS) facial planes and dewy collarbone specular gleam with crisp, physically tactile silk brocade, translucent organza ribbons, antique gold filigree, iridescent feather barbs, realistic animal fur, and glowing handmade lanterns.
- Dramatic high-contrast backlit chiaroscuro and optical atmosphere (`luminous-mist`, `dappled-sylvan`, `celestial-backglow`, `lantern-halation`) with wispy backlit hair rim light and `85mm f/1.4` halation in **`16:9` full-bleed widescreen framing** (sole default unless the user explicitly overrides it).
- **Render Style composition:** Works standalone or as a `style_override` layer over Era Canon skills (`song-dynasty`, `ming-dynasty`) whenever authentic historical tailoring must be preserved inside luminous next-gen 3D CG.

**Out of Scope & Handling:**

- **Visible text, calligraphy overlays, titles, watermarks, UI badges, logos, or posters:** Politely note that this skill generates pure text-free full-bleed CG frames, strip requested text overlays before compiling, or recommend a graphic layout workflow if typography is required.
- **Dark gritty impasto 2D ink art (`guofeng-ink-epic`), authentic 35mm analog historical film (`song-dynasty` / `ming-dynasty` standalone), gritty dark-fantasy realistic CG, flat 2D cel anime, stylized cartoon/Pixar/chibi 3D, or real-life studio cosplay photography:** Flag the mismatch explicitly and ask whether to reinterpret the subject into luminous stylized semi-realistic 3D Guofeng CG or switch to a better-matched skill.
- **Extracting pure visual style DNA from an attached reference image:** Redirect style-DNA extraction to `image-reverse`.

## 2. Input Contract

Accept concise natural-language requests and infer missing defaults rather than interrogating the user:

| Parameter          | Required | Default                   | Notes                                                                                                                                                |
| ------------------ | -------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `subject`          | Yes      | —                         | Character, spirit deity, celestial dancer, or folklore maiden paired with one signature Eastern motif.                                               |
| `archetype`        | No       | Inferred from subject     | One of `mythic-spirit` (fauna/spirit deities), `dunhuang-celestial` (Apsaras, musicians, ribbons), or `folklore-festive` (lantern/heritage maidens). |
| `aspect_ratio`     | No       | `16:9`                    | `16:9` widescreen full-bleed is the sole default for enveloping motifs; override (`3:4`, `9:16`, etc.) only when explicitly requested.               |
| `mood`             | No       | `luminous-mist`           | 4 chiaroscuro lighting/atmosphere presets: `luminous-mist`, `dappled-sylvan`, `celestial-backglow`, `lantern-halation`.                              |
| `facial_archetype` | No       | Inferred from temperament | 4 anti-clone slender young-adult BJD profiles: `sylvan-serene`, `celestial-poised`, `festive-vivacious`, `sovereign-aloof`.                          |

## 3. Prompt Compiler

Assemble **one seamless universal English natural-language prompt** following this exact 6-stage order (~340–460 words, zero tag soup, zero banned buzzwords). Consult [Guofeng 3D CG Visual Lexicon](./references/guofeng-3d-lexicon.md) on demand for concrete materials, optics, facial archetypes, and chiaroscuro mood terms, and when calibrating pacing open [Curated Examples Index](./references/examples/INDEX.md) and read **at most 1 matching group file**:

1. **Framing, Headroom, Archetype & Enveloping Signature Motif:** Lock `16:9` full-bleed widescreen (or explicit override) medium close-up or waist-up three-quarter turn. When subjects wear tall coiled hair buns or soaring gilded crowns, **pull back from a tight medium close-up to a waist-up medium portrait positioned slightly lower in the frame**, leaving a clear `~15%` open upper breathing margin so crowns and hair loops never touch or clip the top edge. Wrap the character inside **ONE monumental curving Eastern motif** forming an S-curve or crescent frame (e.g., arching illuminated fish-dragon lantern, life-size realistic white stag leaning cheek-to-cheek, carved sandalwood _pipa_ with soaring silk ribbons, sweeping fan of iridescent peacock tail feathers). Wrap the character inside **ONE monumental curving Eastern motif** forming an S-curve or crescent frame (e.g., arching illuminated fish-dragon lantern, life-size realistic white stag leaning cheek-to-cheek, carved sandalwood _pipa_ with soaring silk ribbons, sweeping fan of iridescent peacock tail feathers).
2. **Slender BJD Facial Archetype, Gaze & Anatomically Verified Hand Choreography:** Bind one explicit anti-clone facial archetype (`sylvan-serene`, `celestial-poised`, `festive-vivacious`, or `sovereign-aloof`) locking **slender late-teen / young-adult East Asian BJD-cinematic bone structure** (delicate oval/V-line jaw, finely sculpted narrow nose bridge — never childish round cartoon cheeks), iris color/catchlights, brow silhouette, motif-specific makeup (_huadian_, temple feather paint, coral forehead medallion, or pearl cheek dots), expression, sculpted hair with razor-thin backlit flyaway filaments, and **explicit anatomically accurate left/right five-finger hand roles matching camera perspective** (for back-turned _fantan pipa_ poses looking over the right shoulder, map left hand to the neck/pegbox on the left and right hand to the _mudra_ over strings on the right).
3. **Material Contrast & Dewy Specular Lock:** Pair soft satin-porcelain or jade-matte skin showing gentle subsurface scattering (SSS) glow on ear rims, nose bridge, collarbones, and bare shoulders — **plus delicate directional dewy specular highlights along shoulder curve, collarbone, and lower lip** — against physically crisp, near-realistic craft and organic micro-textures: individual animal fur strands, iridescent feather barbs and eyespots, hand-hammered antique gold filigree, coral/turquoise/pearl inlays, fuzzy velvet pom-poms, woven brocade clasps, translucent organza/silk ribbons transmitting backlight, or opalescent hand-painted lantern scales glowing softly from within.
4. **3D CG Medium Lock & Explicit Anti-Drift Guards:** Explicitly establish **stylized semi-realistic 3D cinematic character CG** with physically-based material reflection, heavy `85mm f/1.4` shallow optical depth of field, foreground parallax blur, and dreamy optical halation. Immediately append explicit negative anti-drift guards (`zero stylized cartoon 3D, zero Pixar or Disney animation proportions, zero chibi round cheeks, zero flat overcast studio lighting, zero flat cel-shaded anime fills, zero black outlines, zero oily plastic mannequin sheen, zero neon glow, zero cheap floating magic sparkle clutter, zero studio cosplay photography` — never weaken this into `"rather than"` phrasing).
5. **Cinematic Light-Shadow Chiaroscuro & Optical Atmosphere:** Mandate **BOTH** a blazing luminous light anchor (overexposed backlit veiling glare, diagonal dappled canopy sun patches, molten internal dragon-mouth firelight, or one single natural gilded-hairpin starburst glint) **AND** a deep cool or charcoal shadow anchor (sculpted chiaroscuro falloff across far cheek, under-chin, collar crease, and deep shadowed atmospheric bokeh pocket — never flat overcast grey walls or literal daytime cartoon clouds). Push crisp rim light and dreamy optical bloom/halation through razor-thin backlit stray hair and translucent fabrics while holding balanced value drama (`~55–60%` chiaroscuro glare-and-shadow contrast, `~30–35%` rich mineral/craft palette, `~8–10%` crisp gold, pearl, gem, or molten flame gleam).
6. **Clean-Frame Closure:** Close every prompt by stating the explicit aspect ratio (`16:9` full-bleed edge-to-edge cinematic frame by default, unless overridden), **zero text, zero calligraphy, zero titles, zero watermarks, zero signatures, zero decorative borders, and zero black letterbox bars**.

### Output & Execution Mode

- **Prompt-only (default):** Deliver concise, copy-ready output:
  1. **Archetype & Staging Choice** (1 short line naming `archetype`, `facial_archetype`, `aspect_ratio`, `mood`, light/shadow anchors, and enclosing motif).
  2. **Compiled Prompt** (one clean, copy-ready English natural-language paragraph — no tag soup, no banned buzzwords).
  3. **Pre-Flight Veto Summary** (3–4 short bullets confirming BJD-cinematic anti-cartoon proportions, explicit bright-anchor-vs-dark-shadow atmosphere, anatomical hand mapping, and zero text/borders).
- **Direct generation (when an image tool is available and requested):** Compile the prompt, pass every Pre-Flight check first, render at the target aspect ratio, then audit the resulting image against all 5 `Render Audit` items before delivering or revising.

## 4. Veto Checklist

### Pre-Flight (Before Output or Generation)

- [ ] **Anti-Cartoon BJD Proportions & Anti-Drift Guards:** Prompt locks slender late-teen / young-adult East Asian BJD-cinematic bone structure with satin-porcelain SSS skin and delicate dewy specular highlights, backed by explicit negative guards (`zero stylized cartoon 3D, zero Pixar or Disney animation proportions, zero chibi round cheeks, zero flat overcast studio lighting, zero flat cel-shaded anime fills, zero black outlines, zero oily plastic mannequin sheen, zero neon glow, zero cheap floating magic sparkle clutter, zero studio cosplay photography`).
- [ ] **Paired Light-Shadow Chiaroscuro & Optics:** Prompt explicitly names BOTH a blazing luminous light anchor (veiling glare, dappled canopy sunlight, molten lantern firelight, or single natural hairpin starburst glint) AND a deep cool/charcoal shadow anchor, plus `85mm f/1.4` shallow-DOF bokeh and dreamy optical bloom/halation across backlit stray hair — zero flat overcast grey or literal daytime cartoon clouds.
- [ ] **Anti-Clone Identity, Headroom & Hand Choreography:** Assigns one explicit facial archetype (`sylvan-serene`, `celestial-poised`, `festive-vivacious`, or `sovereign-aloof`) with bespoke makeup, generous top headroom for crowns/buns, and anatomically verified left/right five-finger hand actions matching camera perspective.
- [ ] **Enveloping Single Motif & Clean-Frame Closure:** One monumental curving Eastern motif frames the character cleanly inside shallow optical depth, closing with explicit aspect ratio (`16:9` default), full-bleed perimeter, and zero text, calligraphy, titles, watermarks, signatures, decorative borders, or black letterbox bars.
- [ ] **Zero Banned Slop Tokens:** Confirm none of these empty buzzwords appear in the prompt: `masterpiece`, `best quality`, `top quality`, `8k`, `4k`, `16k`, `ultra detailed`, `insanely detailed`, `hyper detailed`, `trending on artstation`, `award winning`, `hyperrealistic`, `unreal engine`, `octane render`. Name real physical details instead.

### Render Audit (After Generation or Image Review)

- [ ] **Skin SSS, Specular & Proportions:** Slender late-teen / young-adult BJD-cinematic facial proportions with soft satin-porcelain SSS warmth and fine directional dewy collarbone/shoulder highlights — reject Pixar/cartoon round cheeks, oily wax/plastic mannequin sheen, studio flash, or flat 2D cel fills.
- [ ] **Light-Shadow Chiaroscuro & Atmospheric Depth:** Frame clearly exhibits dramatic bright-to-dark atmospheric contrast (blazing backlit glare, dappled sunlight patches, or molten internal firelight pitted against sculpted cool/dark shadows) with wispy hair rim bloom and `85mm f/1.4` bokeh — reject flat overcast grey lighting, literal cartoon clouds, neon washes, or sparkle confetti clutter.
- [ ] **Facial Distinctiveness & Anatomy:** Character expresses the requested facial archetype and motif makeup rather than a generic clone face, with clean unclipped crown/bun headroom, accurate five-finger hand choreography, natural wrist/shoulder twists, and aligned gaze.
- [ ] **Material Micro-Detail Contrast:** Surrounding silk weaves, sheer ribbons, metallic filigree, feather barbs, fur strands, velvet pom-poms, or opalescent lantern scales read with crisp physical micro-texture contrasting smoothly against idealized facial planes.
- [ ] **Clean Full-Bleed Perimeter:** Edge-to-edge full-bleed framing at target aspect ratio with zero stray glyphs, calligraphy, watermarks, UI icons, decorative borders, or black letterbox bars.
