---
name: guofeng-ink-epic
description: Compile universal 21:9 cinematic widescreen prompts and visual audits for Guofeng ink-line painterly illustrations — bold black brush outlines fused with oil impasto shading, 80/20 dark-to-focal accent restraint (default vermilion-crimson), and pure full-bleed artwork with zero text or calligraphy.
---

<!-- image-skills:examples
portraits-and-character: Portraits & Character Focus
tactics-and-duels: Tactics, Foreshortening & Duels
vistas-and-battlefields: Sweeping Vistas & Battlefields
-->

<!-- image-skills:validate
no-visible-text
-->

# Guofeng Ink Epic

Generate bold, cinematic, full-bleed illustrations rooted in Chinese historical and wuxia visual language. Fuse **expressive hand-inked dark brush outlines** with **rich painterly impasto shading** so every frame hits like a high-stakes animated cinema keyframe rather than flat cel-shaded anime or glossy 3D CG plastic.

Consult the bundled local references on demand:

- [Guofeng Visual Lexicon](./references/guofeng-visual-lexicon.md) — open on demand for period armor/wardrobe vocabulary, framing/lens cues, single-light discipline, and mood presets.
- [Curated Examples Index](./references/examples/INDEX.md) — open **at most 1 matching group file** on demand to calibrate pacing and structure without copying props verbatim.

## 1. Scope & Boundaries

**In Scope:**

- Epic Chinese historical subjects from any dynasty (Qin–Han, Three Kingdoms, Tang, Song, Ming, etc.) and wuxia — portraits, foreshortened strategy or duel confrontations, and sweeping architectural or frontier vistas. This skill is a **dynasty-agnostic artistic rendering style** and composes cleanly with era-canon skills (`song-dynasty`, `ming-dynasty`) whenever strict period costume or architectural tailoring is needed.
- Bold hand-inked brush linework paired with painterly dark-toned oil impasto shading, single directional rim light, and one restrained high-contrast focal accent (`80%+` dark/earth base, `<= 20%` focal accent).
- Cinematic `21:9` full-bleed widescreen keyframes (sole default aspect ratio unless the user explicitly overrides it).

**Out of Scope & Handling:**

- **Visible typography, posters, calligraphy overlays, titles, or speech-bubble comics:** Politely note that this skill generates pure text-free full-bleed keyframes, strip requested text overlays before compiling, or suggest a poster/layout workflow if typography is essential.
- **Soft watercolor/pastel picture books, flat cel-shaded anime, glossy 3D CG, Western medieval plate armor, or modern/sci-fi subjects:** Briefly flag the mismatch and ask whether to adapt the subject into dark ink-impasto Chinese historical/wuxia style or switch to a better-matched skill.
- **Extracting visual style DNA from an attached reference image:** Redirect to `image-reverse` (use that skill for `style-only` extraction).

## 2. Input Contract

Accept lightweight natural-language requests and infer missing defaults rather than interrogating the user:

| Parameter      | Required | Default                    | Notes                                                                                                                                                                                              |
| -------------- | -------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `subject`      | Yes      | —                          | Character, action, duel, or battlefield narrative scene.                                                                                                                                           |
| `archetype`    | No       | Inferred from action/scale | Covers close-ups & portraits (`heroic-closeup`, `character-portrait`), foreshortened strategy or duels (`tactical-foreshortened`), and wide vistas (`frontier-vista`).                             |
| `aspect_ratio` | No       | `21:9`                     | `21:9` cinematic widescreen is the **sole default**; switch to another ratio (`16:9`, `3:4`, etc.) only when the user explicitly requests it.                                                      |
| `mood`         | No       | `blazing dusk storm`       | Shifts dark base temperature and focal accent (4 curated presets: `blazing dusk storm`, `amber dust haze`, `blood-ember closeup`, `monsoon ink night`). Default focal accent is vermilion-crimson. |

## 3. Prompt Compiler

Assemble **one seamless universal natural-language prompt** following this exact 6-stage order so image generators lock composition, period authenticity, and brush-plus-impasto physics before finishing details. **Cinematic Staging Headroom (~350–480 words):** give yourself room for **off-center asymmetric staging, billowing cloak/banner silhouette mass, explicit left/right hand choreography, and tactile armor/brush texture**, while keeping backgrounds simplified and uncluttered. Consult [Guofeng Visual Lexicon](./references/guofeng-visual-lexicon.md) on demand for concrete gear, lighting, or lens cues, and if calibrating staging rhythm, open [Curated Examples Index](./references/examples/INDEX.md) and read **at most 1 matching group file** (never load all examples at once):

1. **Framing, Archetype & Anti-Symmetry Staging:** Pick one signature staging blueprint (or adapt gently from the lexicon), and apply the **Anti-Symmetry Rule** — stage heroes **off-center in a dynamic three-quarter turn or leaning angle** with clear gaze/motion breathing room (avoid stiff, dead-center symmetrical frontal poses or mugshots unless explicitly requested):
   - **`heroic-closeup`:** Extreme close-up or tight bust framing, off-center low or eye-level three-quarter gaze, intense angular brows and sharp jawline filling the frame, swept forward in dynamic momentum.
   - **`tactical-foreshortened`:** Dramatic wide-angle perspective with a hero leaning low and diagonally over a foreground plane (e.g., miniature sand-table battlefield, drum rim, blade edge, war map, or bridge rail); exaggerate a foreground clenched fist, weapon, or prop toward the lens with strong depth separation.
   - **`frontier-vista`:** Sweeping panoramic extreme wide shot pitting a compact, crisp-silhouetted hero (airborne leap, cliffside stance, lone rider) against monumental cliffs, valleys, and massed hazy troops or cavalry sweeping across the lower third.
2. **Subject Identity, Silhouette Sweep, Hand Choreography & Period Authenticity:** Specify fierce expression or poised tactical intent, hair (ink-black wild strands or bound topknot/headgear matching the chosen era), and grounded Chinese historical or wuxia attire adapted accurately to the requested dynasty — for example, Qin–Han or Tang iron/lacquered leather lamellar armor with weathered bronze shoulder plates and layered cross-collar tunics, Song heavy infantry lamellar or scholarly _beizi_/_lanshan_ robes beneath _Yingzao Fashi_ timber eaves, Ming _feiyufu_/_yisan_ brocade cloaks, brigandine, and _wushamao_ caps beneath glazed palace walls, or wuxia cloth wrist wraps, woven bamboo hats (`douli`), and period bows, halberds, or dao/jian/xiuchundao blades. Never let generic European plate armor, Qing anachronisms on pre-Qing eras, or fantasy spikes sneak in. Preserve dramatic **wind-whipped silhouette mass** (billowing travel cloaks, frayed hems, banner corners) when fitting the scene, and **explicitly describe what both hands are doing** (e.g., right hand resting on hilt with five natural fingers while left steadies scabbard; right fist driving drumstick forward while left coils back) so generators never swap hands or flatten posture.
3. **Three-Plane Depth & Kinetic Motion:** Anchor foreground, midground, and background explicitly while enforcing **background simplification and negative-space discipline**:
   - _Foreground:_ Motion-blurred silk ribbon slashing across the lens, sunlit sand slipping through fingers over miniature flags, rain-wet bamboo leaves, or a dark pillar edge anchoring parallax. Keep foreground framing minimal — avoid busy icicle curtains or prop clutter.
   - _Midground:_ Sharp focal hero silhouette, expressive hands, sweat/grit or billowing robes, taut armor straps.
   - _Background:_ Swirling ink-brushed storm vortex clouds, jagged stratified cliff faces, mist-filled winding river valleys, distant mountain ridges, or glowing smoke banks. For **`heroic-closeup`**, keep the background strictly atmospheric (mist, rain streaks, storm clouds, simple hazy hints — never crowd portraits with busy distant ships, armies, or detailed props). For **`frontier-vista`**, imply moonlight or dusk through parted clouds and atmospheric glow rather than painting a cliché bright round moon disc unless explicitly requested.
4. **Medium & Rendering Lock (Core Style Signature):** Explicitly bind **hand-inked dark brush linework** (expressive, variable-weight black sumi/dip-pen contours defining brows, knuckles, armor seams, cloth creases, and hair locks) with **rich painterly oil and impasto brushwork** (visible directional strokes, rough dry-brush rocks and clouds, tactile matte fabric, brushed metallic patina) and bold painterly plane economy. Always include **explicit negative anti-drift phrasing** (`zero flat cel-shaded anime fills, zero smooth glossy 3D CG plastic rendering` — do not soften it into weak `"rather than"` wording) so the model stays locked on illustrated grit rather than drifting toward synthetic sheen.
5. **Color Discipline & Dramatic Lighting:** Hold **80%+ restrained dark/earth value mass** (obsidian black, charcoal ink, deep slate-teal storm sky, weathered dark bronze, dusty ochre mist) paired with **<= 20% single high-contrast focal accent color** (**defaulting to vermilion-crimson** silk, lacing cords, command flags, or horizon break; shifting cleanly to one scene-authentic focal hue such as **warm lantern amber, molten fire-gold, or crisp frost-white moonlight** when the narrative calls for it — never flooding the frame or mixing multiple competing saturated accents). Enforce **strictly ONE dominant directional light source** carving sharp warm highlights along cheekbones, hair edges, steel blade tips, and armor rims against cool shadow planes — never stack a glowing horizon break plus a secondary fire or lantern at competing intensity on the focal subject.
6. **Clean-Frame Closure:** Close every prompt by stating the explicit aspect ratio (`21:9` full-bleed edge-to-edge painted canvas by default, unless overridden by the user), **zero text, zero calligraphy, zero titles, zero watermarks, zero signatures, zero decorative borders, and zero black letterbox bars**.

### Output & Execution Mode

- **Prompt-only (default):** Return concise, directly usable output:
  1. **Archetype & Staging Choice** (1 short line naming the chosen archetype, aspect ratio, mood, and 80/20 base-to-accent split).
  2. **Compiled Prompt** (one clean, copy-ready English natural-language paragraph — no tag soup, no banned buzzwords).
  3. **Pre-Flight Veto Summary** (3–4 short bullets confirming what was locked or avoided: linework/impasto balance, 80/20 single-accent restraint, period gear, zero text/borders).
- **Direct generation (when an image tool is available and requested):** Compile the prompt, pass all Pre-Flight checks first, generate the image at the target aspect ratio, then run the Render Audit checks before delivering or revising.

## 4. Veto Checklist

### Pre-Flight (Before Output or Generation)

- [ ] **Ink + Painterly Fusion & Anti-Drift Guards:** Variable-weight black brush contours remain paired with rough painterly impasto strokes, backed by explicit negative anti-drift phrasing (`zero flat cel-shaded anime fills, zero smooth glossy 3D CG plastic rendering` — never weak `"rather than"` phrasing).
- [ ] **Palette Restraint (80/20 Single Accent) & Single Light Logic:** Verify 80%+ dark/earth base + <= 20% single high-contrast focal accent (default vermilion-crimson, adaptable per scene), anchored to **strictly ONE dominant directional key/rim source** against cool deep shadows without competing horizon breaks, fires, or studio fill.
- [ ] **Dynamic Asymmetric Staging, Hand Choreography & Period Authenticity:** Off-center three-quarter staging (no dead-center mugshot unless requested), clear billowing cloak/ribbon silhouette or counter-diagonal, explicit left/right hand placement, uncluttered atmospheric background in close-ups, no cliché moon disc unless requested, and unmistakable ancient Chinese historical/wuxia gear — zero Western knight plate, modern zippers, or plastic sci-fi paneling.
- [ ] **Three-Plane Depth & Clean-Frame Closure:** At least one foreground kinetic or foreshortened anchor gives immediate depth parallax against a simplified atmospheric background, closing with explicit aspect ratio (`21:9` default), full-bleed edges, and zero text, calligraphy, titles, red seals, watermarks, decorative borders, or black letterbox bars.
- [ ] **Zero Banned Slop Tokens:** Confirm none of these empty buzzwords appear in the prompt: `masterpiece`, `best quality`, `top quality`, `8k`, `4k`, `16k`, `ultra detailed`, `insanely detailed`, `hyper detailed`, `trending on artstation`, `award winning`, `hyperrealistic`, `unreal engine`, `octane render`. Name real physical details instead.

### Render Audit (After Generation or Image Review)

- [ ] **Brushwork & Texture Honesty:** Visible hand-inked contours and dry-brush/impasto grain survive across faces, hair, cloth, and stone — reject renders that collapse into flat cel fills or smooth airbrushed 3D plastic skin/armor.
- [ ] **Anatomy, Grip & Gaze Integrity:** Verify finger counts, joint bend directions, weapon/prop grip alignment, eye tracking, and coherent armor/garment symmetry.
- [ ] **Squint Test & 80/20 Focal Separation:** Squint at the image — the primary silhouette and single high-contrast focal accent must separate cleanly from the 80%+ dark/earth mass without cluttered competing saturation.
- [ ] **Clean Full-Bleed Perimeter:** Confirm zero stray glyphs, Chinese calligraphy, title overlays, red artist seals, watermarks, decorative borders, or black top/bottom cinema letterbox bars.
