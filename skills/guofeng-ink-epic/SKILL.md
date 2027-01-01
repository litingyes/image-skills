---
name: guofeng-ink-epic
description: Compile universal natural-language image prompts and visual audits for Guofeng epic ink-line painterly illustrations — bold tapered black brush outlines fused with rich oil/impasto shading, dark obsidian/bronze/ochre palettes punctuated by sharp crimson accents, widescreen dramatic perspective, and Chinese historical, wuxia, xianxia, or mythological subjects. Use whenever the user asks to generate, design, refine, or critique epic Chinese historical warriors, generals, duels, sand-table strategy scenes, frontier canyon battles, dynamic manhua keyframes, or dark painterly Guofeng concept art, even if they only describe the scene mood or reference an epic Chinese comic look. Output pure full-bleed artwork with zero text or calligraphy.
---

<!-- image-skills:shared
primitives/camera-framing.md
primitives/dramatic-lighting.md
primitives/composition-depth.md
veto-checklists/universal-anti-slop.md
-->

<!-- image-skills:examples
portraits-and-character: Portraits & Character Focus
tactics-and-duels: Tactics, Foreshortening & Duels
vistas-myth-and-aftermath: Vistas, Mythic Scale & Aftermath
-->

# Guofeng Ink Epic

Generate bold, cinematic, full-bleed illustrations rooted in Chinese historical, wuxia, and mythological visual language. Fuse **expressive hand-inked dark brush outlines** with **rich painterly impasto shading** so every frame hits like a high-stakes animated cinema keyframe rather than flat cel-shaded anime or glossy 3D CG plastic.

Consult the bundled references as needed:

- [Camera & Framing](./references/shared/primitives/camera-framing.md)
- [Dramatic Lighting](./references/shared/primitives/dramatic-lighting.md)
- [Composition & Depth](./references/shared/primitives/composition-depth.md)
- [Universal Anti-Slop Veto](./references/shared/veto-checklists/universal-anti-slop.md)
- [Guofeng Visual Lexicon](./references/guofeng-visual-lexicon.md)
- [Curated Examples Index (10 worked cases — load 1 matching group only)](./references/examples/INDEX.md)

## 1. Trigger & Anti-Trigger

**Trigger when** the user wants:

- Epic Chinese historical, Chu–Han/Three Kingdoms/Han–Tang military, wuxia, xianxia, or Eastern mythological characters, confrontations, or battlefield vistas.
- Bold hand-inked brush linework paired with painterly dark-toned shading, dramatic rim light, and sharp crimson visual accents.
- Widescreen manhua keyframes or dynamic action stills built on extreme foreshortening, close-up intensity, or vast canyon/horizon scale.

**Do NOT trigger when** the user wants:

- Soft watercolor, pastel, pencil, or children's picture-book illustrations.
- Flat Japanese anime cel-shading, chibi proportions, or clean vector art.
- Western medieval plate-armor fantasy, modern street photography, cyberpunk, or sci-fi machinery.
- Posters, covers, title cards, calligraphy overlays, infographics, or multi-panel comics with speech bubbles.
- Prompt extraction or style transfer from an existing user-provided reference image (use `image-reverse` instead).

## 2. Input Contract

Accept lightweight natural-language requests and infer missing defaults rather than interrogating the user:

| Parameter      | Required | Default                    | Notes                                                                                                                                                                                              |
| -------------- | -------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `subject`      | Yes      | —                          | Character, action, duel, or battlefield narrative scene.                                                                                                                                           |
| `archetype`    | No       | Inferred from action/scale | Covers close-ups & portraits (`heroic-closeup`, `character-portrait`), foreshortened strategy/duels/cavalry (`tactical-foreshortened`), and wide vistas/mythic scale/aftermath (`frontier-vista`). |
| `aspect_ratio` | No       | `21:9`                     | Use `16:9` for standard widescreen; use `3:4` or `4:5` vertical portrait when requested for towering or bust compositions.                                                                         |
| `mood`         | No       | `blazing dusk storm`       | Shifts temperature/atmosphere (e.g., `amber dust haze`, `blood-ember closeup`, `monsoon ink night`, `ink snow squall`, `ember night river`, `stormy mythic dusk`, `ash ember hush`).               |

If the user explicitly supplies Chinese calligraphy or title text, politely note that this skill generates clean, text-free full-bleed artwork (pure visual keyframe only) and strip the text overlay from the compiled prompt.

## 3. Prompt Compiler

Assemble **one seamless universal natural-language prompt** following this exact 6-stage order so image generators lock composition, period authenticity, and brush-plus-impasto physics before finishing details. Read [Curated Examples Index](./references/examples/INDEX.md) first and open **only the single group file** matching the request (never load all 10 examples at once):

1. **Framing & Archetype Staging:** Pick one signature staging blueprint (or adapt gently from the lexicon):
   - **`heroic-closeup`:** Extreme close-up or tight bust framing, low or eye-level confrontational gaze, intense angular brows and sharp jawline filling the frame, swept forward in dynamic momentum.
   - **`tactical-foreshortened`:** Dramatic wide-angle perspective with a hero leaning low over a foreground plane (e.g., miniature sand-table battlefield, blade edge, war map, or bridge rail); exaggerate a foreground clenched fist, weapon, or prop toward the lens with strong depth separation.
   - **`frontier-vista`:** Sweeping panoramic extreme wide shot pitting a compact, crisp-silhouetted hero (airborne leap, cliffside stance, lone rider) against monumental cliffs, valleys, and massed hazy troops or cavalry sweeping across the lower third.
2. **Subject Identity & Period Authenticity:** Specify fierce expression or poised tactical intent, hair (ink-black wild strands or bound topknot with dark wooden/bronze hairpin), and grounded ancient Chinese attire — iron or lacquered leather lamellar armor with red cord lacing, weathered bronze shoulder plates with subtle relief motifs, layered hanfu under-tunics, cloth wrist wraps, period bows, halberds, or dao blades. Never let generic European plate armor or fantasy spikes sneak in.
3. **Three-Plane Depth & Kinetic Motion:** Anchor foreground, midground, and background explicitly:
   - _Foreground:_ Motion-blurred crimson silk ribbon slashing across the lens, sunlit sand slipping through fingers over miniature flags, or blurred galloping cavalry and angled spear tips cutting through ground dust.
   - _Midground:_ Sharp focal hero silhouette, expressive hands, sweat/grit or billowing robes, taut armor straps.
   - _Background:_ Swirling ink-brushed storm vortex clouds, jagged stratified cliff faces, mist-filled winding river valleys, distant mountain ridges, or glowing smoke banks.
4. **Medium & Rendering Lock (Core Style Signature):** Explicitly bind **hand-inked dark brush linework** (expressive, variable-weight black sumi/dip-pen contours defining brows, knuckles, armor seams, cloth creases, and hair locks) with **rich painterly oil and impasto brushwork** (visible directional strokes, rough dry-brush rocks and clouds, tactile matte fabric, brushed metallic patina). Add a concise contrast anchor explaining _no flat cel-shaded anime fills and no smooth glossy 3D CG plastic rendering_ so the model stays locked on illustrated grit rather than drifting toward synthetic sheen.
5. **Color Discipline & Dramatic Lighting:** Hold roughly **80% restrained dark/earth values** (obsidian black, charcoal ink, deep slate-teal storm sky, weathered dark bronze, dusty ochre mist) against **15–20% high-intensity crimson-vermilion focal accents** (flying red silk, armor lacing cords, tiny command flags, blazing horizon break) plus one crisp directional light source (low fiery sunset rim light, ember glow, or sunlit dust shaft) carving sharp warm highlights along cheekbones, hair edges, steel spear tips, and armor rims against cool shadow planes.
6. **Clean-Frame Closure:** Close every prompt by stating the explicit aspect ratio (`21:9` or `16:9`), full-bleed edge-to-edge painted canvas, **zero text, zero calligraphy, zero titles, zero watermarks, zero signatures, zero decorative borders, and zero black letterbox bars**.

### Output Format

Return concise, directly usable output:

1. **Archetype & Staging Choice** (1 short line naming the chosen archetype, aspect ratio, and dominant palette split).
2. **Compiled Prompt** (one clean, copy-ready English natural-language paragraph — no tag soup, no banned buzzwords).
3. **Veto Check Summary** (3–4 short bullets confirming what was locked or avoided: linework/impasto balance, crimson restraint, period gear, zero text/borders).

## 4. Veto Checklist

Verify every compiled prompt (and any generated image the user brings back for review) before signing off:

- [ ] **Ink + Painterly Fusion:** Visible variable-weight black brush contours remain paired with rough painterly strokes — reject renders that collapse into flat cel anime or airbrushed 3D CG plastic skin/armor.
- [ ] **Palette Restraint:** Obsidian/charcoal/bronze/teal-smoke/ochre tones dominate; crimson-vermilion acts strictly as a deliberate focal spark rather than flooding the entire frame.
- [ ] **Period Authenticity:** Armor, robes, hairpins, banners, and weapons read unmistakably as ancient Chinese historical/wuxia craftsmanship — zero Western knight plate, modern zippers, or plastic sci-fi paneling.
- [ ] **Coherent Single Light Logic:** One clear warm rim/backlit source (sunset, ember glow, sunlit mist) separates dark silhouettes from cool deep shadows without conflicting studio fill.
- [ ] **Dynamic Depth & Motion:** At least one foreground kinetic or foreshortened anchor gives immediate depth parallax against a simplified atmospheric background.
- [ ] **Zero Text & Clean Edges:** No Chinese calligraphy, no title overlays, no red artist seals, no gibberish glyphs, no watermarks, and no black top/bottom cinema letterbox bars.
- [ ] **Zero Slop Tokens:** Confirm none of the banned buzzwords from [Universal Anti-Slop Veto](./references/shared/veto-checklists/universal-anti-slop.md) appear in the prompt.
