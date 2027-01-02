---
name: ming-dynasty
description: Ming Dynasty visual canon focused on structured Ming costume and zhuanghua brocade tailoring plus monumental palace, mansion, and Jiangnan architecture. Defaults to 9:16 35mm natural-light film photography with sculpted directional light, and composes cleanly with rendering style skills.
---

<!-- image-skills:examples
costume-and-court: Costume, Court & Figures
halls-and-craft: Ming Halls, Furniture & Craft
architecture-and-streets: Palaces, Mansions & Streets
-->

<!-- image-skills:validate
no-visible-text
-->

# Ming Dynasty (Visual Canon)

Compile universal English prompts grounded in authentic **Ming Dynasty** aesthetics — dignified, architecturally structured, richly crafted, and strictly faithful to Ming tailoring, _zhuanghua_ brocade weaving, palace masonry, and Jiangnan vernacular building craft. By default, renders as **`9:16` vertical 35mm natural-light analog film photography** with sculpted directional light, and composes cleanly as an era-canon layer underneath rendering style skills such as `guofeng-ink-epic` or `image-reverse`.

Consult the bundled local references on demand:

- [Ming Visual Lexicon](./references/ming-visual-lexicon.md) — open on demand for Ming court/daily costume structure, _zhuanghua_ brocade textures, palace and Jiangnan architecture, _huanghuali_ furniture, mood presets, and strict anti-Qing replacements.
- [Curated Examples Index](./references/examples/INDEX.md) — open **at most 1 matching group file** on demand to calibrate staging rhythm and specificity without copying props verbatim.

## 1. Scope & Boundaries

**In Scope:**

- Full Ming Dynasty visual breadth: imperial court figures and _Jinyiwei_ guards, noblewomen and scholar households, Ming-style _huanghuali_ interiors and decorative arts, weathered cinnabar palace complexes, stepped marble terraces, official mansions, and Nanjing/Suzhou Jiangnan bluestone avenues and night markets.
- Deep fidelity to **Ming costume tailoring** (structured _yuanling_ official robes with chest _buzi_ rank badges, pleated _yisan_ and _feiyufu_ cloud-brocade robes, leather-and-jade hoop belts, _wushamao_ over _wangjin_ hairnets, standing-collar _liling_ jackets with brass _zimu kou_ clasps, _bijia_, _yunjian_, _mamianqun_ horse-face skirts with crisp pleats and woven gold hems, _diji_ with restrained _diancui_) and **Ming architecture** (towering cinnabar walls, double-eave yellow/emerald/peacock-blue glazed roofs, marble _xumizuo_ terraces, compact _dougong_ brackets, _xuanzi_ beams, _linghua_ lattice doors, Jiangnan _matouqiang_ fire walls and _paifang_ archways, and clean-lined _huanghuali_ furniture).
- **Standalone default:** `9:16` full-bleed `35mm` natural-light analog film photography with dignified `75/25` deep-ground-to-material-gleam color balance and sculpted directional light.
- **Composed mode (`style_override`):** Pairing this era canon with a dedicated rendering style skill (`guofeng-ink-epic`, `image-reverse`, or another explicit artistic medium) so Ming costume and architectural authenticity stays locked while medium, brushwork, and aspect ratio follow the style layer.

**Out of Scope & Handling:**

- **Visible text, gilded plaque inscriptions, calligraphy overlays, titles, red artist seals, readable shop signs, or posters:** Note politely that this skill produces pure text-free full-bleed images, strip requested text overlays before compiling, or note if a separate graphic layout workflow is needed.
- **Qing, Song, Tang, Japanese, or xianxia/fantasy subjects:** Flag the era mismatch explicitly. Route Song minimalist _beizi_, celadon, and _Yingzao Fashi_ gray-eave requests to `song-dynasty`; reject or clarify Qing queues/_qitou_/horseshoe cuffs, Japanese samurai/kimono styling, and glowing xianxia chiffon requests.
- **Extracting pure visual style DNA from a supplied reference image:** Redirect style-DNA extraction to `image-reverse` (and optionally compose the extracted style back onto a Ming subject using `style_override`).

## 2. Input Contract

Accept lightweight natural-language requests and infer missing defaults instead of interrogating the user:

| Parameter        | Required | Default                | Notes                                                                                                                                                                                           |
| ---------------- | -------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `subject`        | Yes      | —                      | Court figure, guard, household portrait, Ming-style hall, palace colonnade, archway, or bluestone street scene grounded in Ming visual culture.                                                 |
| `archetype`      | No       | Inferred               | One of `costume-court` (tailoring & figures), `hall-craft` (_huanghuali_ interiors & vessels), or `architecture-street` (palaces, mansions & Jiangnan streets).                                 |
| `aspect_ratio`   | No       | `9:16`                 | `9:16` vertical full-bleed is the standalone default; override (`16:9`, `21:9`, `3:4`, etc.) when explicitly requested or governed by a composed style skill.                                   |
| `mood`           | No       | `snow-on-crimson-wall` | 4 curated lighting/color moods: `snow-on-crimson-wall`, `amber-hall-candlelight`, `gilded-slanting-sun`, `jiangnan-lantern-night`. Yielded in composed mode if style skill sets a strict law.   |
| `style_override` | No       | `none`                 | `none` = standalone `35mm` natural-light analog film photography. Set to a style skill name (e.g., `guofeng-ink-epic`, `image-reverse`) or explicit artistic medium to enter **Composed Mode**. |

**Intent Fidelity Rule:** Preserve explicit user cues (age, weathered character, specific prop, lighting, or aspect ratio) verbatim; infer defaults only for omitted slots without overwriting user intent.

## 3. Prompt Compiler

### Standalone vs. Composed Precedence Protocol

Resolve layer ownership before assembling the prompt so no two rules contradict each other:

| Layer                                                 | Standalone Mode (`style_override: none`)                                           | Composed Mode (`style_override` active)                                                                           |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Costume, architecture, vessels & anti-Qing guards** | **Locked by `ming-dynasty`** (always enforced)                                     | **Locked by `ming-dynasty`** (never yielded)                                                                      |
| **Rendering medium & anti-drift guards**              | **Locked by `ming-dynasty`**: `35mm` natural-light film + minimal medium guard     | **Yielded to style skill/medium**; drop film-only medium guard clauses                                            |
| **Aspect ratio**                                      | **`9:16` default** (unless user overrides)                                         | **Yielded to style skill** (e.g., `21:9` for `guofeng-ink-epic`) or explicit user override                        |
| **Palette ratios & lighting discipline**              | **`ming-dynasty` `75/25` deep-ground/material-gleam + sculpted directional light** | **Retained unless the style skill mandates a strict color/light law** (e.g., `guofeng-ink-epic` `80/20` dusk rim) |

### 4-Beat Structured Visual Brief (~180–245 Words)

Assemble **4 clean, focused micro-paragraphs separated by blank lines** inside a fenced ` ```text ` block — zero raw JSON noise, zero unbroken 350-word wall, zero literal Chinese characters, zero literal `%` math, and zero concrete forbidden-noun lists. Consult [Ming Visual Lexicon](./references/ming-visual-lexicon.md) on demand for exact tailoring, _zhuanghua_ brocade, palace masonry, _matouqiang_ vernacular walls, and _huanghuali_ furniture cues. If calibrating composition rhythm, open [Curated Examples Index](./references/examples/INDEX.md) and read **at most 1 matching group file** (never copy a matching case's props verbatim):

1. **Beat 1 — Medium, Film Intent & Explicit Shot Scale (~30–45 words):** Open purely positively with the active aspect ratio (`9:16` full-bleed default), **`35mm` natural-light analog film photograph**, period-cinema editorial intent, **explicit shot scale matched to archetype**, and off-center asymmetric staging. **State `35mm natural-light analog film` ONCE here — never repeat it again later in the prompt.** (In Composed Mode, open with the target style skill's medium lock instead of `35mm` film.)
   - _`costume-court`:_ poised three-quarter `85mm` period-cinema portrait with generous headroom.
   - _`hall-craft`:_ **explicit `full-length seated interior study`** with `50mm` calm depth and generous surrounding shadowed hall space — **never write `interior portrait`**, which zooms into a tight waist-up crop and cuts off _mamianqun_ woven hem bands.
   - _`architecture-street`:_ monumental `28mm` rectilinear architectural study keeping masonry and column verticals dead plumb.
2. **Beat 2 — Subject, Grounded Natural Portraiture & Visual-Geometry-First Ming Tailoring (~70–95 words):**
   - _Grounded Natural Casting (Anti-Influencer Slop):_ Unless an aged or weathered character is requested, depict poised, authentic East Asian period-film leads (20s) with **unretouched natural facial detail** — realistic skin light-scattering, subtle fine pores, faint stray hairline wisps, calm genuine micro-expression, natural eye catchlight, and clear five-finger hand choreography. **Avoid generic AI beauty superlatives** (`strikingly handsome`, `strikingly beautiful`, `symmetrical bone structure`, `porcelain complexion`, `radiant`) that trigger airbrushed C-drama beauty filters.
   - _Visual-Geometry-First Ming Tailoring:_ Lead with concrete observable cut, silhouette, weave, and hardware geometry, pairing romanized Ming terms only as crisp secondary labels (and **never insert literal Chinese characters** inside the compiled prompt so native multimodal models never leak stray glyphs).
   - _Positive Structural Pre-Emption (No Qing Pink-Elephant Lists in Prompt):_ Lock authentic Ming anatomy **positively** so forbidden silhouettes cannot form:
     - _Men:_ Full natural dark hairline tightly enclosed beneath a woven black horsehair _wangjin_ hairnet under a rounded black-gauze _wushamao_ cap with two flat horizontal oval paddle wings extending straight outward left and right; structured round-collar _yuanlingpao_ with square chest _buzi_ badge or pleated-skirt _yisan_ beneath heavy _feiyufu_ cloud-brocade satin woven with muted oxidized antique-gold _zhuanghua_ weft; broad black-leather hoop belt set with white jade or gilt plaques; wide straight open official cuffs revealing crisp white inner sleeve rims; unadorned brocade chest free of neck ornaments; curved brass-fitted Ming _xiuchundao_ waist saber.
     - _Women:_ Standing-collar silk jacket fastened by tiny rounded antique-brass clasp buttons (_liling ao_, optional _bijia_ or _yunjian_) with softly curved wide sleeves over crisp ivory inner cuffs, paired with a pleated horse-face skirt (_mamianqun_) built around a flat smooth central front apron panel flanked by deep pressed knife pleats and broad woven antique-gold _zhuanghua_ hem bands; sleek crown chignon inside a filigree wire _diji_ crown with slender gold hairpins and sparse turquoise _diancui_. For seated `hall-craft` poses, favor **graceful hands resting serenely folded in her lap** (or one hand relaxed in her lap and one lightly brushing the armrest — avoid stiffly gripping both armrests outward).
     - **Keep banned Qing/Japanese nouns out of the compiled prompt** (`shaved foreheads`, `Manchu queues`, `qitou`, `dalachi`, `huapendi`, `horseshoe cuffs`, `rosary beads`, `Japanese katana` belong strictly in `Pre-Flight` and `Render Audit`, never in the image input).
3. **Beat 3 — Single-Zone Spatial Depth & Positive Emptiness (~45–60 words):** Commit to **one cohesive architectural zone** (imperial cinnabar palace corridor, OR quiet _huanghuali_ interior hall, OR Jiangnan _matouqiang_ lane) plus at most 1–2 crisp anchors/vessels (e.g., weathered cinnabar wall crowned by one sweep of double-eave glazed _liuliwa_ roofs and compact _dougong_; OR for `hall-craft`, one sculptural clean-lined _huanghuali_ _quanyi_ chair showing honey-amber woodgrain and **one modest, well-proportioned Jingdezhen cobalt blue-and-white plum vase on a slender low _huanghuali_ side table placed cleanly inside the frame opposite her off-center seated pose** for balanced triangular composition without crowding or clipping the border, backed by warm dark-honey wooden lattice doors and deep shadowed hall expanse). Describe open negative space **positively** — e.g., _"an expansive, uninterrupted weathered cinnabar wall stretching cleanly across the upper and right space"_ or _"completely deserted rain-damp chiselled bluestone paving beneath a vast clear sky"_ — **never write literal `%` math (`45%`) and never list excluded scene props (`merchant houses`, `archways`, `crowds`, `crumbling holes`)**. Describe plaques, lintels, and lanterns positively as plain uninscribed surfaces.
4. **Beat 4 — Single Directional Light, Palette Dominance & Minimal 2-Clause Guard (~35–50 words):**
   - _Standalone mode (or composed mode without a conflicting style color law):_ Describe how **one dominant directional natural light source** interacts physically with brocade weft, lacquered wood, stone, porcelain glaze, and skin, paired with fine organic silver-halide grain and gentle highlight roll-off (for `amber-hall-candlelight`, emphasize **warm amber directional candle glow carving rich golden relief into dark-honey woodgrain, woven brocade, and warm natural skin catchlight against velvety deep shadows** rather than flat cool grey-brown ambient lighting). Express the `75–80% / 20–25%` planning balance using **visual-dominance language** (_"predominantly grounded in deep weathered cinnabar, obsidian silk, and shadowed stone, punctuated sparingly by muted oxidized antique-gold weft gleam and pale jade"_) rather than literal `75–80%` / `20–25%` numbers.
   - _Composed mode with strict style color law (e.g., `guofeng-ink-epic`):_ Defer palette balance and contrast to the active style skill while keeping authentic Ming surface materials and silhouettes.
   - _Minimal 2-Clause Closing Guard (≤ 22 words total):_ End with **at most 2 concise negative clauses** — (1) Standalone medium guard (omit in Composed Mode): `no glossy 3D CG plastic or airbrushed retouching`, and (2) clean-frame closure: `Full-bleed edge-to-edge 9:16 photograph, no text, plaques, seals, watermarks, or borders.` (adapt aspect ratio and format word in Composed Mode).

### Output & Execution Mode

- **Prompt-only (default):** Return concise, directly usable output:
  1. **Mode & Staging Choice** (1 short line naming mode — Standalone or Composed + style — archetype, aspect ratio, mood, and base-to-gleam palette hierarchy).
  2. **Compiled Prompt** (one copy-ready fenced ` ```text ` block containing the **4 clean micro-paragraphs**, ~180–245 words total — zero tag soup, zero banned slop tokens, zero literal CJK characters).
  3. **Pre-Flight Veto Summary** (3–4 short bullets confirming Ming tailoring/_zhuanghua_ & single-zone anchors, positive anti-Qing pre-emption, grounded casting & minimal 2-clause guard, and clean-frame closure).
- **Direct generation (when an image tool is available and requested):** Compile the prompt, pass all Pre-Flight checks first, generate at the target aspect ratio, then run Render Audit before delivering or revising.

## 4. Veto Checklist

### Pre-Flight (Before Output or Generation)

- [ ] **4-Beat Budget (~180–245w), Explicit Shot Scale & Positive Emptiness:** Prompt sits in 4 clean micro-paragraphs inside a fenced ` ```text ` block, locks medium/aspect/explicit shot scale in Beat 1 ONCE (zero duplicate `35mm` block; for `hall-craft`, confirm **`full-length seated interior study`** rather than `interior portrait` so full _mamianqun_ hem bands, balanced side-table vessel scale, and calm shadowed hall breathing room remain intact), uses 1 focal subject + 1 cohesive zone + at most 1–2 anchors, and describes open negative space & palette hierarchy qualitatively — **zero literal `%` math (`45%`, `75–80%`, `20–25%`)** inside the prompt.
- [ ] **Grounded Natural Film Portraiture & Visual-Geometry-First Tailoring:** Zero AI beauty superlatives (`strikingly handsome`, `strikingly beautiful`, `symmetrical bone structure`, `porcelain complexion`, `radiant`). Human casting uses authentic unretouched skin light-scattering, subtle fine pores, faint stray hairline wisps, and calm natural micro-expression (unless aged/weathered was requested). Ming garment/architecture cues lead with observable visual geometry before romanized terms, with **zero literal Chinese characters** anywhere in the prompt.
- [ ] **Positive Anti-Qing Pre-Emption (No Pink-Elephant Negation Lists):** Agent confirms the compiled prompt structurally excludes Qing drift (shaved foreheads/queues, Manchu _qitou_/_dalachi_, _huapendi_ shoes, horseshoe cuffs, court rosary beads, over-carved bulky Qing rosewood), Japanese samurai/katana/obi drift, Song pale _beizi_ weakening, and Xianxia glowing foil — **strictly via positive Ming geometry** (full hairline under _wangjin_, flat horizontal oval _wushamao_ wings, straight open cuffs, unadorned chest, clean-lined _huanghuali_ joinery). Confirm NONE of those forbidden nouns or excluded scene props (`merchant houses`, `archways`, `crowds`, `crumbling holes`) appear as negative lists inside the prompt.
- [ ] **Standalone vs. Composed Precedence & Minimal 2-Clause Closing Guard:** Standalone mode closes with **at most 2 short negative clauses** (`no glossy 3D CG plastic or airbrushed retouching` + `Full-bleed edge-to-edge <AR> photograph, no text, plaques, seals, watermarks, or borders.`). Composed mode drops film-only medium guards cleanly so zero rules contradict the active style skill.
- [ ] **Single Directional Light & Zero Banned Slop Tokens:** Verify **strictly one dominant directional light source** interacting physically with real materials (or clean yield in Composed Mode), and reject any occurrence of: `masterpiece`, `best quality`, `top quality`, `8k`, `4k`, `16k`, `ultra detailed`, `insanely detailed`, `hyper detailed`, `trending on artstation`, `award winning`, `hyperrealistic`, `unreal engine`, `octane render`.

### Render Audit (After Generation or Image Review)

- [ ] **Zero Qing / Cross-Era Leakage:** Inspect hairlines, cuffs, collar clasps, furniture carvings, and roof silhouettes directly — reject any braided queue, Manchu _qitou_, horseshoe cuff, court rosary necklace, bulky Qing carved rosewood, or Japanese katana/obi geometry.
- [ ] **Brocade, Timber & Photogenic Skin Honesty:** Standalone renders must display tangible _zhuanghua_ woven thread relief, refined cinnabar patina, charismatic period-film lead beauty with clear healthy skin texture, sculpted directional contrast, and fine `35mm` grain — reject shiny cosplay foil, dull/tired casting, or airbrushed 3D smoothing. Composed renders must faithfully match the active style skill's medium without conflict.
- [ ] **Minimalist Clarity, Grip & Architectural Plumb:** Verify uncluttered `1 + 2 + 40%` breathing space (single architectural zone, zero busy prop pileups), finger counts, saber/prop grip alignment, flat horizontal _wushamao_ wings, straight plumb columns, and coherent _mamianqun_ pleats.
- [ ] **Clean Full-Bleed Perimeter:** Confirm blank palace plaques, lintels, and lanterns with zero stray Chinese characters, calligraphy overlays, gibberish glyphs, red seals, watermarks, white frames, or black bars.
