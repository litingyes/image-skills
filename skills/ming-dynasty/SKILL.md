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

## 3. Prompt Compiler

### Standalone vs. Composed Precedence Protocol

Resolve layer ownership before assembling the prompt so no two rules contradict each other:

| Layer                                                 | Standalone Mode (`style_override: none`)                                           | Composed Mode (`style_override` active)                                                                           |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Costume, architecture, vessels & anti-Qing guards** | **Locked by `ming-dynasty`** (always enforced)                                     | **Locked by `ming-dynasty`** (never yielded)                                                                      |
| **Rendering medium & anti-drift guards**              | **Locked by `ming-dynasty`**: `35mm` natural-light film + anti-CG/outline guards   | **Yielded to style skill/medium**; drop film-only `zero black outlines` / `zero painted brushwork` clauses        |
| **Aspect ratio**                                      | **`9:16` default** (unless user overrides)                                         | **Yielded to style skill** (e.g., `21:9` for `guofeng-ink-epic`) or explicit user override                        |
| **Palette ratios & lighting discipline**              | **`ming-dynasty` `75/25` deep-ground/material-gleam + sculpted directional light** | **Retained unless the style skill mandates a strict color/light law** (e.g., `guofeng-ink-epic` `80/20` dusk rim) |

### 6-Stage Prompt Assembly (~180–260 Words)

Assemble **one seamless universal English natural-language paragraph** in this exact order — lean, sculptural, and uncluttered. Consult [Ming Visual Lexicon](./references/ming-visual-lexicon.md) on demand for exact tailoring, _zhuanghua_ brocade, palace masonry, _matouqiang_ vernacular walls, and _huanghuali_ furniture cues. If calibrating composition rhythm, open [Curated Examples Index](./references/examples/INDEX.md) and read **at most 1 matching group file**:

1. **Framing, Architectural Gravitas & Visual Subtraction (`1 + 2 + 40%`):** Establish the active aspect ratio (`9:16` vertical full-bleed by default, or overridden ratio). Enforce strict **visual subtraction**: **1 primary focal subject + at most 1–2 architectural or prop anchors + 35–50% calm uncluttered negative space** (clean weathered cinnabar wall, clear late-afternoon sky, quiet dark hall shadow, or damp empty bluestone). Never stack palace colonnades + merchant _matouqiang_ houses + _paifang_ archway + street props in a single vertical frame. Stage subjects off-center with dignified poise and generous headroom.
2. **Ming Costume Tailoring, Lead-Actor Charisma & Anti-Qing Quarantine:** Pair crisp-shouldered Ming silhouettes and woven _zhuanghua_ silk with **charismatic, photogenic East Asian period-film lead casting** (unless the user explicitly requests an elderly or weathered character) — sharp chiseled jawline, intense phoenix eyes, straight nose bridge, clean-shaven aristocratic presence for men (mid-to-late 20s); refined symmetrical bone structure, luminous dignified gaze, clear porcelain complexion, poised highborn beauty for women (early-to-mid 20s). Avoid both plastic AI influencer filters and tired/plain bystander faces:
   - _Men:_ Round-collar official _yuanlingpao_ with woven square chest rank badge (_buzi_); pleated _yisan_ and _feiyufu_ flying-fish robes woven in deep obsidian, crimson, or mineral indigo satin brocade with muted oxidized antique-gold _zhuanghua_ cloud motifs; broad black-leather hoop belt inlaid with white jade or gilt plaques; fine black horsehair _wangjin_ hairnet across the full natural hairline underneath a classic black-gauze _wushamao_ official cap with **two flat horizontal oval paddle wings protruding straight outward left and right (zero pointed upward flaps)**. Keep hands clean and natural (five fingers).
   - _Women:_ Standing-collar (_liling_) long _ao_ jacket fastened sharply by tiny antique-brass _zimu kou_ clasp buttons (optional _bijia_ or _yunjian_), paired with a structured _mamianqun_ horse-face skirt showing a flat central _qunmen_ apron panel flanked by deep crisp knife pleats and woven antique-gold _zhuanghua_ hem bands; sleek crown chignon inside a filigree wire _diji_ crown with slender gold hairpins and restrained turquoise _diancui_ accents.
   - _Strict Qing Quarantine (Always Enforced):_ `zero shaved foreheads, zero braided Manchu queues, zero Qing qitou or dalachi headdresses, zero elevated huapendi shoes, zero horseshoe cuffs, zero Qing court rosary beads`.
3. **Ming Architecture & Single-Zone Purity:** Commit to **one cohesive architectural zone** per frame (either imperial cinnabar palace colonnade, OR clean _huanghuali_ interior hall, OR Jiangnan _matouqiang_ lane — never mash two zones together): clean weathered cinnabar-crimson palace walls (refined subtle patina, avoiding ugly crumbling holes), double-eave _wudian_/_xieshan_ roofs in imperial yellow, emerald green, or peacock-blue glazed _liuliwa_ tiles, carved white-marble _xumizuo_ balustrades, thick crimson-lacquered columns, compact _dougong_ brackets, muted blue-green-gold _xuanzi_ beams, tall _linghua_ lattice doors, or sculptural clean-lined _huanghuali_/_zitan_ _quanyi_ chairs and _qiaotouan_ tables paired with **at most 1 vessel** (e.g., Jingdezhen cobalt blue-and-white vase). Leave all plaques, lintels, and lanterns strictly blank and uninscribed.
4. **Rendering Medium & Anti-Drift Lock:**
   - _Standalone mode (`style_override: none`):_ Specify **`35mm` natural-light analog film photography** with fine organic silver-halide grain, natural lens perspective (`50mm–85mm` creamy optical bokeh for portraits/interiors, `24mm–35mm` plumb rectilinear verticals for architecture), clear natural skin with fine organic `35mm` film texture, raised silk-brocade weft relief, tarnished brass/jade sheen, and refined plaster patina. Close the medium clause with explicit negative anti-drift phrasing: `zero glossy 3D CG plastic skin, zero airbrushed beauty filters, zero digital cosplay studio lighting, zero flat cel-shading, zero black outlines`.
   - _Composed mode (`style_override` active):_ Apply the target style skill's exact medium, stroke physics, edge behavior, and anti-drift guards directly onto Stages 1–3. Omit `35mm` film language and omit `zero black outlines` / `zero painted brushwork` clauses so the composed style renders cleanly without contradiction.
5. **Color Architecture & Sculpted Directional Lighting:**
   - _Standalone mode (or composed mode without a conflicting style color law):_ Hold **`75–80%` grounded deep value mass** (obsidian silk, weathered cinnabar-crimson wall, deep mineral indigo/lapis, aged _huanghuali_ dark honey-brown wood, chiselled bluestone, shadowed timber hall) paired with **`20–25%` dignified material gleam** (muted woven antique-gold _zhuanghua_ brocade threads — never fluorescent yellow, official crimson/scarlet silk, cobalt-blue porcelain glaze, cold forged steel, aged gilt brass, pale jade). Enforce **strictly one dominant directional sculpted light source** (crisp winter snowfall bounce against cinnabar walls, low-angle golden afternoon sun slicing tall colonnades, warm directional interior candlelight carving brocade and hardwood relief, or rain-slick night lantern glow across bluestone). Maintain deep readable shadows and crisp metallic/silk highlights — zero flat studio fill or competing artificial rigs.
   - _Composed mode with strict style color law (e.g., `guofeng-ink-epic`):_ Defer palette ratio and key-light contrast to the active style skill while retaining authentic Ming silhouettes, joinery, and materials.
6. **Clean-Frame Closure:** Close by stating the active aspect ratio (`9:16` full-bleed edge-to-edge photograph by default, or overridden ratio and artwork format in composed mode), `zero text, zero calligraphy, zero titles, zero readable plaques or shop signs, zero red artist seals, zero watermarks, zero decorative borders, and zero black letterbox or pillarbox bars`.

### Output & Execution Mode

- **Prompt-only (default):** Return concise, directly usable output:
  1. **Mode & Staging Choice** (1 short line naming mode — Standalone or Composed + style — archetype, aspect ratio, mood, and base-to-gleam palette split).
  2. **Compiled Prompt** (one clean, copy-ready English natural-language paragraph — zero tag soup, zero banned slop tokens).
  3. **Pre-Flight Veto Summary** (3–4 short bullets confirming Ming tailoring/_zhuanghua_ & architectural anchors, strict anti-Qing exclusions, medium/precedence lock, and clean-frame closure).
- **Direct generation (when an image tool is available and requested):** Compile the prompt, pass all Pre-Flight checks first, generate at the target aspect ratio, then run Render Audit before delivering or revising.

## 4. Veto Checklist

### Pre-Flight (Before Output or Generation)

- [ ] **Visual Subtraction (`1 + 2 + 40%`) & Lead-Actor Charisma:** Prompt stays lean (~180–260 words) with 1 focal subject, 1 cohesive architectural zone, at most 1–2 supporting props/anchors, and 35–50% calm negative space. Human subjects use charismatic, photogenic young East Asian period-film lead casting (unless an aged character was requested) with clear healthy skin texture on organic `35mm` film grain — neither tired bystanders nor plastic airbrushed influencers.
- [ ] **Ming Costume, _Zhuanghua_ & Architecture Canon:** Verify structured Ming tailoring (_yuanlingpao_/_buzi_, _yisan_/_feiyufu_, _wangjin_ + flat horizontal-winged _wushamao_, standing-collar _ao_ with _zimu kou_ clasps, _mamianqun_ flat apron + deep pleats + gold woven band, _diji_+_diancui_) with calm natural hands, and authentic single-zone Ming architecture (refined weathered cinnabar walls, double-eave yellow/emerald/peacock-blue glazed roofs, marble _xumizuo_ terraces, compact _dougong_, _xuanzi_ beams, _linghua_ doors, or clean-lined _huanghuali_ furniture).
- [ ] **Strict Anti-Qing & Cross-Era Quarantine:** Explicitly reject Qing drift (shaved foreheads/braided queues, Manchu _qitou_/_dalachi_, _huapendi_ shoes, horseshoe cuffs, court rosary beads, over-carved bulky Qing rosewood), Japanese samurai armor/kimono/obi/katana drift, Song pale-minimalist _beizi_ weakening, and plastic xianxia glow/gold foil.
- [ ] **Standalone vs. Composed Medium Precedence:** In Standalone mode, confirm `35mm` natural-light analog film cues plus explicit negative guards (`zero glossy 3D CG plastic skin, zero airbrushed beauty filters, zero digital cosplay studio lighting, zero flat cel-shading, zero black outlines`). In Composed mode, confirm film-only anti-outline/anti-painting clauses were dropped cleanly so zero rules contradict the style skill.
- [ ] **Color & Sculpted Light Discipline:** In Standalone mode, verify `75–80%` grounded deep mass + `20–25%` dignified woven antique-gold/cobalt/brass/scarlet material gleam and **strictly one dominant directional light source** (or verify clean yield to a composed style skill's declared color/light law).
- [ ] **Clean-Frame Closure & Zero Banned Slop Tokens:** Confirm active aspect ratio, full-bleed edge-to-edge frame, and zero text, calligraphy, titles, readable plaques/signs, red seals, watermarks, borders, or letterbox/pillarbox bars. Reject any occurrence of: `masterpiece`, `best quality`, `top quality`, `8k`, `4k`, `16k`, `ultra detailed`, `insanely detailed`, `hyper detailed`, `trending on artstation`, `award winning`, `hyperrealistic`, `unreal engine`, `octane render`.

### Render Audit (After Generation or Image Review)

- [ ] **Zero Qing / Cross-Era Leakage:** Inspect hairlines, cuffs, collar clasps, furniture carvings, and roof silhouettes directly — reject any braided queue, Manchu _qitou_, horseshoe cuff, court rosary necklace, bulky Qing carved rosewood, or Japanese katana/obi geometry.
- [ ] **Brocade, Timber & Photogenic Skin Honesty:** Standalone renders must display tangible _zhuanghua_ woven thread relief, refined cinnabar patina, charismatic period-film lead beauty with clear healthy skin texture, sculpted directional contrast, and fine `35mm` grain — reject shiny cosplay foil, dull/tired casting, or airbrushed 3D smoothing. Composed renders must faithfully match the active style skill's medium without conflict.
- [ ] **Minimalist Clarity, Grip & Architectural Plumb:** Verify uncluttered `1 + 2 + 40%` breathing space (single architectural zone, zero busy prop pileups), finger counts, saber/prop grip alignment, flat horizontal _wushamao_ wings, straight plumb columns, and coherent _mamianqun_ pleats.
- [ ] **Clean Full-Bleed Perimeter:** Confirm blank palace plaques, lintels, and lanterns with zero stray Chinese characters, calligraphy overlays, gibberish glyphs, red seals, watermarks, white frames, or black bars.
