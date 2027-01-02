---
name: guofeng-3d-cg
description: Compile universal 16:9 unified Chinese Xianxia 3D CG and luminous 2.5D painterly prompts — smooth jade-porcelain CG faces, haute-couture filigree and translucent scale/silk regalia, dense motif framing, tilted dynamics, and lifted milky backlit haze with zero text.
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

Generate unified, opulent, full-bleed character frames styled as a **high-budget Chinese Xianxia 3D CG animated film still fused with luminous 2.5D painterly atmospheric lighting**. Keep face, hair, costume, and motif locked inside **one cohesive non-photographic CG medium** with **haute-couture ornamental density**, **tight tilted edge-bleed framing**, and **lifted milky backlit haze** — never live-action cosplay skin pores, sparse stripped-down props, cute oversized doll eyes, literal forest/cloud backdrops, flat cel-shaded anime, oily plastic mannequins, or ball-jointed doll seams.

Consult the bundled local references on demand:

- [Guofeng 3D CG Visual Lexicon](./references/guofeng-3d-lexicon.md) — open on demand for non-photographic medium unity, haute-couture ornamental craft, cool CG facial archetypes, and lifted milky haze moods.
- [Curated Examples Index](./references/examples/INDEX.md) — open **at most 1 matching group file** on demand to calibrate pacing and ornamental richness without copying props verbatim.

## 1. Scope & Boundaries

**In Scope:**

- Stylized semi-realistic Chinese Xianxia 3D CG and luminous 2.5D painterly fantasy character close-ups (`mythic-spirits`, `dunhuang-celestial`, `folklore-festive`).
- Unified digital CG rendering across skin, hair, jewelry, textiles, and creatures paired with maximalist Eastern haute-couture craft — unbroken walls of overlapping peacock plumage, fish-scale armor & glassy wing-fins, jewel-scaled heirloom lanterns, stacked Dunhuang bronze-gold bangles & mural-painted _pipas_, glowing white hair curtains & antler-vine chest pieces.
- Default `16:9` tight tilted close-ups with bold edge-bleed cropping, soft painterly motion blur, and lifted milky backlit haze inside pure abstract mist-to-shadow voids.
- **Render Style composition:** Works standalone or as a `style_override` layer over Era Canon skills (`song-dynasty`, `ming-dynasty`) whenever authentic historical tailoring must shine inside unified luminous 3D CG.

**Out of Scope & Handling:**

- **Visible text, calligraphy overlays, titles, watermarks, UI badges, logos, or posters:** Note that this skill outputs pure text-free full-bleed artwork, strip requested text overlays before compiling, or recommend a graphic layout workflow if typography is essential.
- **Dark gritty impasto 2D ink art (`guofeng-ink-epic`), authentic 35mm analog historical film (`song-dynasty` / `ming-dynasty` standalone), gritty dark-fantasy realistic CG, flat 2D cel anime, Pixar/chibi cartoon 3D, or real-life cosplay photography:** Flag the mismatch explicitly and ask whether to reinterpret into unified luminous Xianxia 3D CG or switch skills.
- **Extracting pure visual style DNA from an attached reference image:** Redirect style-DNA extraction to `image-reverse`.

## 2. Input Contract

Accept concise natural-language requests and infer missing defaults rather than interrogating the user:

| Parameter          | Required | Default                   | Notes                                                                                                                                         |
| ------------------ | -------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `subject`          | Yes      | —                         | Character, spirit deity, celestial dancer, or folklore maiden paired with one monumental dense Eastern motif.                                 |
| `archetype`        | No       | Inferred from subject     | One of `mythic-spirit`, `dunhuang-celestial`, or `folklore-festive`.                                                                          |
| `aspect_ratio`     | No       | `16:9`                    | `16:9` tight tilted close-up with bold edge-bleed is the default; override (`3:4`, `9:16`, etc.) or pull back only when explicitly requested. |
| `mood`             | No       | `luminous-mist`           | 4 lifted-haze abstract void presets: `luminous-mist`, `dappled-sylvan`, `celestial-backglow`, `lantern-halation`.                             |
| `facial_archetype` | No       | Inferred from temperament | 4 cool idealized young-adult 3D-CG profiles: `sylvan-serene`, `celestial-poised`, `festive-vivacious`, `sovereign-aloof`.                     |

**Intent Fidelity Rule:** Honor explicit user motif, gender, palette, expression, character detail, or aspect-ratio choices verbatim; infer defaults only for omitted slots without overwriting user intent.

## 3. Prompt Compiler

Assemble **one rich yet focused universal English natural-language paragraph (~250–330 words)** in this exact 6-stage order. **Critical anti-photo rule:** do **NOT** include camera, lens, f-stop, or diffusion-filter jargon (`85mm`, `f/1.2`, `diffusion-filter`, `real human skin pores`) — those words split faces into live-action cosplay photography pasted over CGI props. **Cross-Medium Word Guard:** keep `'painterly'` scoped strictly to lighting, haze, or motion blur (`luminous 2.5D painterly atmospheric lighting`, `soft painterly motion blur`) — never rewrite it as `'painterly brushwork'`, which pulls volumetric 3D-CG toward 2D illustration contours. Consult [Guofeng 3D CG Visual Lexicon](./references/guofeng-3d-lexicon.md) on demand, and open [Curated Examples Index](./references/examples/INDEX.md) to read **at most 1 matching group file**:

1. **Unified Medium Declaration (Pure Positive Opening):** Open immediately and **purely positively** (zero negative clauses in Stage 1) by binding the entire frame as a **unified high-budget Chinese Xianxia 3D CG animated film still fused with luminous 2.5D painterly atmospheric lighting**, delivering smooth volumetric sculpted digital CG unity across face, hair, costume, and motif. Keep banned drift nouns (`live-action photography`, `skin pores`, `cosplay`, `Pixar`, `doll eyes`, `doll seams`) strictly in `Pre-Flight` and `Render Audit` rather than dumping a 10-item `zero ...` wall in Stage 1.
2. **Tight Tilted Proximity & Bold Edge-Bleed:** Frame tight (chest-up, bust-up, shoulder-up back turn, or intimate cheek-to-cheek close-up) with a **`15°–22°` diagonal tilt** and soft painterly motion blur on whipping braids, ribbons, or sleeves. Let outer silk ribbons, whipping hair wisps, branching antlers, arched dragon-fish spines, and dense plumage walls **bleed boldly past frame edges**, while keeping primary headdress crowns and hero instrument heads (e.g., carved _pipa_ scroll neck) readable inside the silhouette rather than inadvertently chopping them off.
3. **Explicit Gender, Cool Idealized 3D-CG Face & Luminous Hair Curtains:** Anchor **explicit character gender (`she/her` female deity/maiden or `he/him` male deity)** matching the request so gender never drifts. Assign one cool young-adult CG facial archetype (`festive-vivacious`, `sylvan-serene`, `celestial-poised`, or `sovereign-aloof`) specifying mature young-adult proportions, seamless smooth jade- or snow-porcelain CG skin, **refined elongated almond eyes**, delicate sculpted nose/V-chin, motif makeup, creamy specular shoulder highlight, and **frothy halos or vertical curtains of ultra-fine backlit hair wisps**.
4. **Maximalist Haute-Couture Ornamental Craft:** Pile authentic, rich Eastern craft density onto garments and props — sculpted gilded fish-scale pauldrons with translucent glassy wing-fins and rainbow-scale sashes; antique bronze filigree crowns piled with velvet pom-poms and glass beads; stacked hammered bronze-gold bangles covering both forearms plus ruby/turquoise back-chains and mural-painted dark antique _pipas_ strung with taut silk strings; sculpted antler-branch berry-and-ivy chest pieces; or blush-dark chest plumage with radiating needle-thin gold hairpin rays. Keep hand choreography concise and anatomically clear.
5. **Monumental Dense Motif & Lifted Milky Backlit Haze:** Pack the motif densely (hundreds of tiny glistening jewel-like lantern scales, unbroken overlapping walls of iridescent peacock tail feathers dissolving into directional motion blur and metallic specular glints, wide wet-dyed floral silk ribbons, or dew-laced weathered antlers). Flood **lifted milky silver-white backlit fog** or **blinding white sky haze** smoothly across foreground and background against rich dark shadow contrast inside a **pure, featureless atmospheric void** (described purely positively — keep `green trees`, `brown trunks`, and `daytime clouds` out of the prompt).
6. **Minimal 2-Clause Guard & Clean-Frame Closure:** Close with **at most 2 concise negative clauses**: `no photographic realism, no 2D drawn outlines, no flat cel-shading, no neon glow; full-bleed edge-to-edge 16:9 artwork, no text, seals, watermarks, or borders.` (adjust aspect ratio if overridden).

### Output & Execution Mode

- **Prompt-only (default):** Deliver (1) **Archetype & Staging Choice** (1 line: `archetype`, `facial_archetype`, `tilt`, `mood`, hero couture/motif craft), (2) **Compiled Prompt** (one ~250–330 word unified non-photographic paragraph inside a fenced ` ```text ` block), and (3) **Pre-Flight Veto Summary** (3–4 short bullets).
- **Direct generation (when an image tool is available and requested):** Pass Pre-Flight checks first, render at the target aspect ratio, and audit honestly against all 5 `Render Audit` items before accepting or retrying.

## 4. Veto Checklist

### Pre-Flight (Before Output or Generation)

- [ ] **Pure Positive Stage 1, Cross-Medium Word Guard & Zero Lens Jargon:** Stage 1 opens cleanly with unified Chinese Xianxia 3D CG + `luminous 2.5D painterly atmospheric lighting` (zero opening negative wall; confirm **zero** `"painterly brushwork"` wording). Confirm **zero** `85mm`, `f/1.2`, `lens`, `diffusion-filter`, or `real human skin pores` wording anywhere in the prompt.
- [ ] **Positive Pre-Emption & Minimal 2-Clause Closing Guard:** Mature CG anatomy, seamless smooth porcelain CG skin, unbroken dense motif, and pure featureless misty void are enforced **positively** — keep concrete forbidden nouns (`doll eyes`, `doll seams`, `Pixar`, `real forest trees`, `brown trunks`, `clouds`, `sparse floating feathers`, `skin pores`, `cosplay`) strictly out of the compiled prompt and verify them only at Render Audit. Close Stage 6 with `no photographic realism, no 2D drawn outlines, no flat cel-shading, no neon glow; full-bleed edge-to-edge <AR> artwork, no text, seals, watermarks, or borders.`
- [ ] **Explicit Gender, Hero-Silhouette Readability & Haute-Couture Density:** Explicit `she/her` or `he/him` anchor matches the request; primary headdress crowns and hero instrument heads stay readable inside the tilted silhouette while outer ribbons/plumage bleed boldly. Costumes and signature motifs carry rich layered Eastern craft (scale armor/wing-fins, stacked bangles/back-chains/taut-string _pipa_ murals, antler-vine filigree, or unbroken dense plumage wall) with lifted milky backlit chiaroscuro inside a pure featureless void.
- [ ] **Clean-Frame Closure & Zero Banned Slop Tokens:** Explicit aspect ratio (`16:9` default), edge-to-edge full-bleed artwork, zero text, seals, watermarks, or borders. Confirm none of these empty buzzwords appear: `masterpiece`, `best quality`, `top quality`, `8k`, `4k`, `16k`, `ultra detailed`, `insanely detailed`, `hyper detailed`, `trending on artstation`, `award winning`, `hyperrealistic`, `unreal engine`, `octane render`.

### Render Audit (After Generation or Image Review)

- [ ] **Medium Unity (No Cosplay-Photo Split):** Face, hair, hands, costume, and creature inhabit one cohesive luminous 3D-CG / 2.5D painterly world — reject photographic skin pores pasted beside CGI props, visible ball-jointed doll seams, or cute oversized doll-eye drift.
- [ ] **Haute-Couture Ornamental Richness:** Attire, hairpins, jewelry, and hero motifs show rich layered Eastern craft density — reject plain simplified robes, blank prop surfaces, or sparse scattered floating feathers.
- [ ] **Lifted Milky Haze & Atmospheric Flow:** Backlit milky mist or blinding sky haze wraps foreground and background smoothly with subtle painterly motion blur — reject harsh cutout edges, literal green forest trees, or fluffy daytime clouds.
- [ ] **Magnetic Expression & Clean Anatomy:** Refined cool elongated CG beauty with unmistakable emotional allure plus accurate five-finger hands, wrists, and natural shoulder/back twists.
- [ ] **Clean Full-Bleed Perimeter:** Edge-to-edge full-bleed framing at target aspect ratio with zero stray glyphs, calligraphy, watermarks, UI icons, decorative borders, or black letterbox bars.
