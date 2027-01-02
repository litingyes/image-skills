---
name: song-dynasty
description: Northern and Southern Song Dynasty visual canon focused on authentic Song costume tailoring and Yingzao Fashi architecture. Defaults to 9:16 35mm natural-light analog film photography with low-saturation celadon restraint, and composes cleanly with rendering style skills.
---

<!-- image-skills:examples
costume-and-portraits: Costume & Portraits
interiors-and-vessels: Interiors, Craft & Daily Life
architecture-and-streets: Architecture, Courtyards & Streets
-->

<!-- image-skills:validate
no-visible-text
-->

# Song Dynasty (Visual Canon)

Compile universal English prompts grounded in authentic **Northern and Southern Song Dynasty** aesthetics — restrained, scholarly, tactile, and structurally faithful to Song costume tailoring and _Yingzao Fashi_ timber architecture. By default, renders as **`9:16` vertical 35mm natural-light analog film photography**, and composes cleanly as an era-canon layer underneath rendering style skills such as `guofeng-ink-epic` or `image-reverse`.

Consult the bundled local references on demand:

- [Song Visual Lexicon](./references/song-visual-lexicon.md) — open on demand for Song costume construction, _Yingzao Fashi_ architecture details, vessels, lighting moods, and era anti-drift replacements.
- [Curated Examples Index](./references/examples/INDEX.md) — open **at most 1 matching group file** on demand to calibrate staging rhythm and specificity without copying props verbatim.

## 1. Scope & Boundaries

**In Scope:**

- Full Northern and Southern Song visual breadth: imperial and civil official court figures, scholarly chambers, whisked-tea and incense craft, white-walled gardens, rainy timber pavilions, stone canal bridges, and Bianjing or Lin'an timber streets.
- Deep fidelity to **Song costume tailoring** (straight-collar _beizi_, _moxiong_, pleated _baidiequn_/_xuanqun_, Song trousers, round-collar robes/_lanshan_/_daopao_, stiff-winged or straight _futou_ caps, _dongpojin_, matte tonal-damask silks and ramie) and **_Yingzao Fashi_ architecture** (slender timber proportions, deep gently-pitched gray earthenware tile eaves, crisp exposed _dougong_ brackets, straight-mullion _zhiling_ paper windows, _xunzhang_ railings, _meirenkao_ benches).
- **Standalone default:** `9:16` full-bleed `35mm` natural-light analog film photography with low-saturation celadon/ink color restraint and diffused natural lighting.
- **Composed mode (`style_override`):** Pairing this era canon with a dedicated rendering style skill (`guofeng-ink-epic`, `image-reverse`, or another explicit artistic medium) so period authenticity stays locked while medium, brushwork, and aspect ratio follow the style layer.

**Out of Scope & Handling:**

- **Visible text, poetry calligraphy overlays, titles, red artist seals, readable shop signs, or posters:** Note politely that this skill produces pure text-free full-bleed images, strip requested text overlays before compiling, or note if a separate graphic layout workflow is needed.
- **Ming, Qing, Tang, Japanese, or xianxia/fantasy subjects:** Flag the era mismatch explicitly. Route Ming court, _feiyufu_, _mamianqun_, or glazed-tile palace requests to `ming-dynasty`; route Qing, Tang, Japanese kimono, or xianxia chiffon requests by asking whether to reinterpret the subject in authentic Song tailoring and architecture or switch to another workflow.
- **Extracting pure visual style DNA from a supplied reference image:** Redirect style-DNA extraction to `image-reverse` (and optionally compose the extracted style back onto a Song subject using `style_override`).

## 2. Input Contract

Accept lightweight natural-language requests and infer missing defaults instead of interrogating the user:

| Parameter        | Required | Default        | Notes                                                                                                                                                                                           |
| ---------------- | -------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `subject`        | Yes      | —              | Figure, craft moment, interior chamber, courtyard, palace hall, canal bridge, or street scene grounded in Song visual culture.                                                                  |
| `archetype`      | No       | Inferred       | One of `costume-portrait` (figures & tailoring), `chamber-craft` (interiors, furniture & vessels), or `architecture-street` (buildings, gardens & alleys).                                      |
| `aspect_ratio`   | No       | `9:16`         | `9:16` vertical full-bleed is the standalone default; override (`16:9`, `21:9`, `3:4`, etc.) when explicitly requested or governed by a composed style skill.                                   |
| `mood`           | No       | `celadon-rain` | 4 curated lighting/color moods: `celadon-rain`, `paper-window-morning`, `incense-dusk`, `bianjing-lantern-mist`. Yielded in composed mode if the style skill enforces its own strict color law. |
| `style_override` | No       | `none`         | `none` = standalone `35mm` natural-light analog film photography. Set to a style skill name (e.g., `guofeng-ink-epic`, `image-reverse`) or explicit artistic medium to enter **Composed Mode**. |

**Intent Fidelity Rule:** Preserve explicit user cues (age, weathered character, specific prop, lighting, or aspect ratio) verbatim; infer defaults only for omitted slots without overwriting user intent.

## 3. Prompt Compiler

### Standalone vs. Composed Precedence Protocol

Resolve layer ownership before assembling the prompt so no two rules contradict each other:

| Layer                                                 | Standalone Mode (`style_override: none`)                                       | Composed Mode (`style_override` active)                                                                           |
| ----------------------------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| **Costume, architecture, vessels & anti-anachronism** | **Locked by `song-dynasty`** (always enforced)                                 | **Locked by `song-dynasty`** (never yielded)                                                                      |
| **Rendering medium & anti-drift guards**              | **Locked by `song-dynasty`**: `35mm` natural-light film + minimal medium guard | **Yielded to style skill/medium**; drop film-only medium guard clauses                                            |
| **Aspect ratio**                                      | **`9:16` default** (unless user overrides)                                     | **Yielded to style skill** (e.g., `21:9` for `guofeng-ink-epic`) or explicit user override                        |
| **Palette ratios & lighting discipline**              | **`song-dynasty` `85/15` celadon/ink restraint + diffused natural light**      | **Retained unless the style skill mandates a strict color/light law** (e.g., `guofeng-ink-epic` `80/20` dusk rim) |

### 4-Beat Structured Visual Brief (~180–245 Words)

Assemble **4 clean, focused micro-paragraphs separated by blank lines** inside a fenced ` ```text ` block — zero raw JSON noise, zero unbroken long wall, zero literal Chinese characters, zero literal `%` math, and zero concrete forbidden-noun lists. Consult [Song Visual Lexicon](./references/song-visual-lexicon.md) on demand for exact tailoring, _Yingzao Fashi_ joinery, and vessel terminology. If calibrating composition rhythm, open [Curated Examples Index](./references/examples/INDEX.md) and read **at most 1 matching group file** (never copy a matching case's props verbatim):

1. **Beat 1 — Medium, Film Intent & Explicit Shot Scale (~30–45 words):** Open purely positively with the active aspect ratio (`9:16` full-bleed default), **`35mm` natural-light analog film photograph**, period-cinema editorial intent, **explicit shot scale matched to archetype**, and off-center asymmetric staging. **State `35mm natural-light analog film` ONCE here — never repeat it again later in the prompt.** (In Composed Mode, open with the target style skill's medium lock instead of `35mm` film.)
   - _`costume-portrait`:_ serene three-quarter `85mm` period-cinema portrait with generous headroom.
   - _`chamber-craft`:_ **explicit `full-length seated interior study` or calm `50mm` craft study** (never tight `interior portrait` that crops garment drape or crowds vessels), placing vessels balanced cleanly inside the frame opposite the figure with unhurried gestures (hands folded serenely in lap or gently whisking tea).
   - _`architecture-street`:_ tranquil `28mm–40mm` rectilinear architectural study keeping slender columns and bridge/eave geometry plumb.
2. **Beat 2 — Subject, Grounded Natural Portraiture & Visual-Geometry-First Song Tailoring (~70–95 words):**
   - _Grounded Natural Casting (Anti-Influencer Slop):_ Unless an aged or weathered character is requested, depict poised, authentic East Asian period-film leads (20s) with **unretouched natural facial detail** — realistic skin light-scattering, subtle fine pores, faint stray hairline wisps, calm genuine micro-expression, natural eye catchlight, and clear five-finger hand choreography. **Avoid generic AI beauty superlatives** (`strikingly graceful`, `symmetrical bone structure`, `porcelain complexion`, `radiant`) that trigger airbrushed filters.
   - _Visual-Geometry-First Song Tailoring:_ Lead with observable cut, vertical drape, and matte weave before romanized labels (`beizi`, `moxiong`, `baidiequn`, `xuanqun`, `yuanlingpao`, `lanshan`, `daopao`, `futou`, `dongpojin`, `luo`, `ling`, `sha`), with **zero literal Chinese characters** inside the compiled prompt so native multimodal models never leak stray glyphs.
   - _Positive Structural Pre-Emption (No Cross-Era Pink-Elephant Lists in Prompt):_ Lock Song anatomy and tailoring **positively**:
     - _Women:_ Long straight-collar open-front _beizi_ jacket with high side vents falling vertically over a soft fitted _moxiong_ chest wrap tied with slender silk ribbon cords (or flat cross-collar inner _ru_ edge), paired with a finely pleated wraparound _baidiequn_ or _xuanqun_ matte silk skirt; sleek low nape chignon secured by a single plain white jade or horn hairpin.
     - _Men:_ Scholarly round-collar _yuanlingpao_, dark-trimmed _lanshan_, or cross-collar _daopao_ secured by a thin knotted silk cord belt (or restrained matte iron lamellar when requested); full bound hair under a stiff-winged or straight-tailed black lacquered silk _futou_ cap or folded dark _dongpojin_ scholar turban; straight open cuffs.
     - **Keep forbidden Ming/Qing/Tang/Japanese/Xianxia nouns strictly in `Pre-Flight` and `Render Audit`** — never write them as negative lists inside the compiled prompt.
3. **Beat 3 — Minimalist _Yingzao Fashi_ Setting & Positive Emptiness (~45–60 words):** Select **1–2 crisp Song architectural or craft anchors** per frame — slender unpainted cedar columns, deep gently-pitched plain matte gray-black earthenware _tongwa_/_banwa_ tile eaves, crisp exposed _dougong_ brackets, straight-mullion _zhiling_ fibrous mulberry-paper windows, _xunzhang_ railings, _meirenkao_ benches, single-arch pale granite canal bridge, clean-lined dark-lacquered or raw-elm table, Ru-ware cracked-ice celadon censer, or black hare's-fur _Jian_ ware tea bowl. Describe open negative space **positively** (expansive calm white lime-plaster wall, soft misty rain air, quiet paper-window light, mirror-still canal water, plain uninscribed lintels/scrolls/lanterns) — **zero literal `%` math (`40%`, `45%`)** and **zero excluded-prop negative lists**.
4. **Beat 4 — Single Diffused Natural Light, Celadon Palette Dominance & Minimal 2-Clause Guard (~35–50 words):**
   - _Standalone mode (or composed mode without a conflicting style color law):_ Describe how **one dominant diffused natural light source** (overcast misty rain skylight, directional daylight through mulberry-paper mullions, dappled bamboo shade, or localized quiet candle/paper-lantern glow for `incense-dusk` / `bianjing-lantern-mist`) interacts physically with matte silk/ramie, damp cedar, earthenware tile, paper, glaze, and skin, paired with fine organic silver-halide grain and gentle tonal roll-off. Express the `85/15` celadon restraint qualitatively (_"predominantly muted Ru-ware celadon mist, moon-white raw silk, crab-shell sage, and diluted ink gray, accented quietly by aged cedar or soft amber lantern warmth"_) — **zero literal `%` math**.
   - _Composed mode with strict style color law (e.g., `guofeng-ink-epic`):_ Defer palette ratio and key-light contrast to the active style skill while retaining authentic Song surface materials and period silhouettes.
   - _Minimal 2-Clause Closing Guard (≤ 22 words total):_ End with **at most 2 concise negative clauses** — (1) Standalone medium guard (omit in Composed Mode): `no glossy 3D CG plastic or airbrushed retouching`, and (2) clean-frame closure: `Full-bleed edge-to-edge 9:16 photograph, no text, plaques, seals, watermarks, or borders.` (adapt aspect ratio and format word in Composed Mode).

### Output & Execution Mode

- **Prompt-only (default):** Return concise, directly usable output:
  1. **Mode & Staging Choice** (1 short line naming mode — Standalone or Composed + style — archetype, aspect ratio, mood, and base-to-accent palette hierarchy).
  2. **Compiled Prompt** (one copy-ready fenced ` ```text ` block containing the **4 clean micro-paragraphs**, ~180–245 words total — zero tag soup, zero banned slop tokens, zero literal CJK characters).
  3. **Pre-Flight Veto Summary** (3–4 short bullets confirming Song tailoring and _Yingzao Fashi_ anchors, positive cross-era pre-emption, grounded casting & minimal 2-clause guard, and clean-frame closure).
- **Direct generation (when an image tool is available and requested):** Compile the prompt, pass all Pre-Flight checks first, generate at the target aspect ratio, then run Render Audit before delivering or revising.

## 4. Veto Checklist

### Pre-Flight (Before Output or Generation)

- [ ] **4-Beat Budget (~180–245w), Explicit Shot Scale & Positive Emptiness:** Prompt sits in 4 clean micro-paragraphs inside a fenced ` ```text ` block, locks medium/aspect/explicit shot scale in Beat 1 ONCE (zero duplicate `35mm` block; for `chamber-craft`, use `full-length seated interior study` or calm `50mm` craft study rather than tight `interior portrait`), uses 1 focal subject + at most 1–2 anchors, and describes open negative space & palette hierarchy qualitatively — **zero literal `%` math (`40%`, `85%`, `15%`)** inside the prompt.
- [ ] **Grounded Natural Film Portraiture & Visual-Geometry-First Tailoring:** Zero AI beauty superlatives (`strikingly graceful`, `symmetrical bone structure`, `porcelain complexion`, `radiant`). Human casting uses authentic unretouched skin light-scattering, subtle fine pores, faint stray hairline wisps, and calm genuine micro-expression (unless aged/weathered was requested). Song garment/architecture cues lead with observable visual geometry before romanized terms, with **zero literal Chinese characters** anywhere in the prompt.
- [ ] **Positive Cross-Era Pre-Emption (No Pink-Elephant Negation Lists):** Agent confirms the compiled prompt structurally excludes Ming drift (standing metal-clasp collars, _mamianqun_, winged gauze _wushamao_, yellow glazed palace roofs), Qing drift (shaved foreheads/queues, Manchu _qitou_/_dalachi_, horseshoe cuffs, rosary beads, over-carved rosewood), Tang scarlet peony excess, Japanese kimono/obi, and Xianxia glowing chiffon — **strictly via positive Song geometry** (open straight-front _beizi_, _moxiong_, matte _baidiequn_, plain jade hairpin or _futou_/_dongpojin_, straight open cuffs, gray earthenware eaves). Confirm NONE of those forbidden nouns or excluded props appear as negative lists inside the prompt.
- [ ] **Standalone vs. Composed Precedence & Minimal 2-Clause Closing Guard:** Standalone mode closes with **at most 2 short negative clauses** (`no glossy 3D CG plastic or airbrushed retouching` + `Full-bleed edge-to-edge <AR> photograph, no text, plaques, seals, watermarks, or borders.`). Composed mode drops film-only medium guards cleanly so zero rules contradict the active style skill.
- [ ] **Single Diffused Natural Light & Zero Banned Slop Tokens:** Verify **strictly one dominant diffused natural light source** (or quiet candle/lantern glow where mood applies; clean yield in Composed Mode), and reject any occurrence of: `masterpiece`, `best quality`, `top quality`, `8k`, `4k`, `16k`, `ultra detailed`, `insanely detailed`, `hyper detailed`, `trending on artstation`, `award winning`, `hyperrealistic`, `unreal engine`, `octane render`.

### Render Audit (After Generation or Image Review)

- [ ] **Tailoring, Architecture & Era Honesty:** Confirm eaves stay gently pitched with plain gray earthenware tiles, mullions stay slender and straight, garments hang vertically in matte woven natural silk/ramie — reject any accidental Ming standing collar, _mamianqun_, yellow glazed palace roof, Qing hair/cuffs, or over-ornamented rosewood carving.
- [ ] **Medium Integrity & Photogenic Skin Honesty:** Standalone renders must display refined, expressive period-film lead beauty on organic `35mm` grain with clear healthy skin texture and unforced natural light falloff — reject both dull/tired casting and plastic airbrushed smoothing or digital studio glow. Composed renders must faithfully match the active style skill's medium without hybrid confusion.
- [ ] **Minimalist Clarity, Hands & Negative Space:** Verify uncluttered `1 + 2 + 40%` breathing space (zero busy prop pileups or split-zone architectural crowding), natural finger counts, coherent grips, balanced off-center posture, and clean vertical framing.
- [ ] **Clean Full-Bleed Perimeter:** Confirm blank lintels/scrolls/lanterns with zero stray Chinese characters, gibberish glyphs, calligraphy overlays, red seals, watermarks, white frames, or black bars.
