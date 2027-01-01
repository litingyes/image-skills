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

## 3. Prompt Compiler

### Standalone vs. Composed Precedence Protocol

Resolve layer ownership before assembling the prompt so no two rules contradict each other:

| Layer                                                 | Standalone Mode (`style_override: none`)                                         | Composed Mode (`style_override` active)                                                                           |
| ----------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Costume, architecture, vessels & anti-anachronism** | **Locked by `song-dynasty`** (always enforced)                                   | **Locked by `song-dynasty`** (never yielded)                                                                      |
| **Rendering medium & anti-drift guards**              | **Locked by `song-dynasty`**: `35mm` natural-light film + anti-CG/outline guards | **Yielded to style skill/medium**; drop film-only `zero black outlines` / `zero painted brushwork` clauses        |
| **Aspect ratio**                                      | **`9:16` default** (unless user overrides)                                       | **Yielded to style skill** (e.g., `21:9` for `guofeng-ink-epic`) or explicit user override                        |
| **Palette ratios & lighting discipline**              | **`song-dynasty` `85/15` celadon/ink restraint + diffused natural light**        | **Retained unless the style skill mandates a strict color/light law** (e.g., `guofeng-ink-epic` `80/20` dusk rim) |

### 6-Stage Prompt Assembly (~180–260 Words)

Assemble **one seamless universal English natural-language paragraph** in this exact order — lean, poetic, and uncluttered. Consult [Song Visual Lexicon](./references/song-visual-lexicon.md) on demand for exact tailoring, _Yingzao Fashi_ joinery, and vessel terminology. If calibrating composition rhythm, open [Curated Examples Index](./references/examples/INDEX.md) and read **at most 1 matching group file**:

1. **Framing, Vertical Geometry & Visual Subtraction (`1 + 2 + 40%`):** Establish the active aspect ratio (`9:16` vertical full-bleed by default, or overridden ratio). Enforce strict **visual subtraction**: **1 primary focal subject + at most 1–2 supporting props or architectural anchors + 35–50% calm uncluttered negative space** (misty rain air, clean lime-plaster wall, soft paper-window bokeh, quiet shadow, or mirror-still water). Never cram multiple architectural zones or 3–4 tabletop props into one vertical frame. Use off-center asymmetric staging with graceful headroom and full vertical drape of layered Song garments.
2. **Song Costume Tailoring, Lead-Actor Poise & Hands:** When human figures appear, pair authentic matte Song tailoring with **refined East Asian period-film lead casting** (unless the user explicitly asks for an elderly or weathered character) — graceful oval bone structure, clear luminous almond eyes, slender neck, clear healthy complexion, and serene scholarly allure for women (early 20s); clean sculpted jawline, calm expressive dark eyes, slender brows, clean-shaven refined poise for young scholars (mid-20s). Avoid both plastic AI influencer filters and plain/tired documentary faces:
   - _Women:_ Long straight-collar open-front _beizi_ jacket with side vents falling vertically over a fitted _moxiong_ chest wrap or cross-collar inner _ru_, paired with finely pleated _baidiequn_ or _xuanqun_ silk skirt; sleek low nape chignon pinned with a plain white jade or horn hairpin and subtle luminous natural makeup.
   - _Men:_ Scholarly round-collar _yuanlingpao_, dark-trimmed _lanshan_, cross-collar _daopao_ with thin silk cord belt, or restrained military lamellar over dark indigo under-tunics; stiff-winged or straight _futou_ official cap or folded dark _dongpojin_ scholar turban.
   - _Fabrics & Hands:_ Matte tonal-damask raw silk (_luo_, _ling_, _sha_) and crisp woven ramie with subtle vertical drape — zero glittering synthetic satin or dense gold-thread crusting. Describe **both** hands cleanly and simply (natural calm gesture, five fingers).
3. **Song Architecture (_Yingzao Fashi_) & Minimalist Setting:** Select **1–2 crisp architectural or craft anchors** per frame — never an entire cluttered streetscape plus boat plus interior props: slender upright timber column proportions, deep gently-pitched overhanging eaves with delicate upturned corners, plain matte gray-black earthenware _tongwa_/_banwa_ roof tiles (avoid sprawling imperial yellow glazed palace roofs), crisp exposed _dougong_ brackets, muted lime-washed walls, unpainted cedar joinery, straight-mullion (_zhiling_) fibrous mulberry-paper windows, _xunzhang_ railings, _meirenkao_ benches, single-arch pale granite canal bridges, minimalist dark-lacquered tables, cracked-ice celadon censers, or black hare's-fur _Jian_ ware tea bowls. Keep lintels, plaques, scrolls, and lanterns strictly blank and uninscribed.
4. **Rendering Medium & Anti-Drift Lock:**
   - _Standalone mode (`style_override: none`):_ Specify **`35mm` natural-light analog film photography** with fine organic silver-halide grain, natural lens perspective (`50mm–85mm` creamy optical bokeh for portraits/craft, `28mm–40mm` rectilinear verticals for architecture), clear natural skin with fine organic `35mm` film texture, woven thread grain, weathered timber, and matte glaze crazing. Close the medium clause with explicit negative anti-drift phrasing: `zero glossy 3D CG plastic skin, zero airbrushed beauty filters, zero digital cosplay studio lighting, zero flat cel-shading, zero black outlines`.
   - _Composed mode (`style_override` active):_ Apply the target style skill's exact medium, stroke physics, edge behavior, and anti-drift guards directly onto Stages 1–3. Omit `35mm` film language and omit `zero black outlines` / `zero painted brushwork` clauses so the composed style renders cleanly without contradiction.
5. **Color Architecture & Lighting Discipline:**
   - _Standalone mode (or composed mode without a conflicting style color law):_ Hold **`85%+` low-saturation, high-nuance value mass** (Ru-ware celadon mist, moon-white raw silk, crab-shell sage-gray, damp charcoal slate, pale tea-brown timber, diluted ink gray) punctuated by **`<= 15%` quiet warm or dark accents** (soft amber paper-window glow, unbleached lantern warmth, aged dark lacquer, withered lotus ochre, single pale winter plum branch). Enforce **strictly one dominant diffused natural light source** (overcast misty rain skylight, soft directional daylight filtered through fibrous paper mullions, dappled bamboo-leaf shade, or a single quiet candle flame with gentle tonal roll-off and open shadowed ink grays). Zero high-saturation crimson/gold overload, zero neon haze, and zero competing studio fill.
   - _Composed mode with strict style color law (e.g., `guofeng-ink-epic`):_ Defer palette ratio and key-light contrast to the active style skill while retaining authentic Song surface materials and period silhouettes.
6. **Clean-Frame Closure:** Close by stating the active aspect ratio (`9:16` full-bleed edge-to-edge photograph by default, or overridden ratio and artwork format in composed mode), `zero text, zero calligraphy, zero titles, zero readable shop signs, zero red artist seals, zero watermarks, zero decorative borders, and zero black letterbox or pillarbox bars`.

### Output & Execution Mode

- **Prompt-only (default):** Return concise, directly usable output:
  1. **Mode & Staging Choice** (1 short line naming mode — Standalone or Composed + style — archetype, aspect ratio, mood, and base-to-accent palette split).
  2. **Compiled Prompt** (one clean, copy-ready English natural-language paragraph — zero tag soup, zero banned slop tokens).
  3. **Pre-Flight Veto Summary** (3–4 short bullets confirming Song tailoring and _Yingzao Fashi_ architecture anchors, cross-dynasty exclusions, medium/precedence lock, and clean-frame closure).
- **Direct generation (when an image tool is available and requested):** Compile the prompt, pass all Pre-Flight checks first, generate at the target aspect ratio, then run Render Audit before delivering or revising.

## 4. Veto Checklist

### Pre-Flight (Before Output or Generation)

- [ ] **Visual Subtraction (`1 + 2 + 40%`) & Lead-Actor Poise:** Prompt stays focused (~180–260 words) with 1 focal subject, at most 1–2 supporting anchors/props, and 35–50% calm negative space. Human subjects use refined, photogenic young East Asian period-film lead casting (unless an aged character was requested) with clear healthy skin on organic `35mm` film grain — neither plain/tired bystanders nor plastic airbrushed influencers.
- [ ] **Song Costume & _Yingzao Fashi_ Architecture Canon:** Verify genuine Song tailoring (_beizi_, _moxiong_, _baidiequn_, _yuanlingpao_/_lanshan_, _futou_/_dongpojin_, matte tonal-damask silk/ramie) with calm natural hands, and authentic Song architectural geometry (deep gently-pitched gray earthenware tile eaves, crisp exposed _dougong_, straight-mullion paper windows, restrained unpainted/dark-cedar timber, minimalist vessels).
- [ ] **Cross-Era Anti-Anachronism Quarantine:** Explicitly guard against Ming drift (standing metal-clasp collars, _mamianqun_ horse-face apron skirts, winged gauze _wushamao_ caps, expansive yellow glazed palace roofs), Qing drift (shaved foreheads/braided queues, Manchu _qitou_/_dalachi_, horseshoe cuffs, court rosary beads, over-carved bulky rosewood), Tang drift (high-waisted loud scarlet-and-peony gowns, heavy round floral makeup), Japanese kimono/obi styling, and modern xianxia glowing chiffon.
- [ ] **Standalone vs. Composed Medium Precedence:** In Standalone mode, confirm `35mm` natural-light analog film cues plus explicit negative guards (`zero glossy 3D CG plastic skin, zero airbrushed beauty filters, zero digital cosplay studio lighting, zero flat cel-shading, zero black outlines`). In Composed mode, confirm film-only anti-outline/anti-painting clauses were dropped cleanly so zero rules contradict the style skill.
- [ ] **Color & Light Restraint:** In Standalone mode, verify `85%+` low-saturation celadon/moon-white/slate/ink base + `<= 15%` quiet accent and **strictly one dominant diffused natural light source** (or verify clean yield to a composed style skill's declared color/light law).
- [ ] **Clean-Frame Closure & Zero Banned Slop Tokens:** Confirm active aspect ratio, full-bleed edge-to-edge frame, and zero text, calligraphy, titles, readable signs, red seals, watermarks, borders, or letterbox/pillarbox bars. Reject any occurrence of: `masterpiece`, `best quality`, `top quality`, `8k`, `4k`, `16k`, `ultra detailed`, `insanely detailed`, `hyper detailed`, `trending on artstation`, `award winning`, `hyperrealistic`, `unreal engine`, `octane render`.

### Render Audit (After Generation or Image Review)

- [ ] **Tailoring, Architecture & Era Honesty:** Confirm eaves stay gently pitched with plain gray earthenware tiles, mullions stay slender and straight, garments hang vertically in matte woven natural silk/ramie — reject any accidental Ming standing collar, _mamianqun_, yellow glazed palace roof, Qing hair/cuffs, or over-ornamented rosewood carving.
- [ ] **Medium Integrity & Photogenic Skin Honesty:** Standalone renders must display refined, expressive period-film lead beauty on organic `35mm` grain with clear healthy skin texture and unforced natural light falloff — reject both dull/tired casting and plastic airbrushed smoothing or digital studio glow. Composed renders must faithfully match the active style skill's medium without hybrid confusion.
- [ ] **Minimalist Clarity, Hands & Negative Space:** Verify uncluttered `1 + 2 + 40%` breathing space (zero busy prop pileups or split-zone architectural crowding), natural finger counts, coherent grips, balanced off-center posture, and clean vertical framing.
- [ ] **Clean Full-Bleed Perimeter:** Confirm blank lintels/scrolls/lanterns with zero stray Chinese characters, gibberish glyphs, calligraphy overlays, red seals, watermarks, white frames, or black bars.
