---
version: 1
slug: 'src-pages-index-astro'
primary_target: 'src/pages/index.astro'
related_targets:
  [
    'src/pages/cases/[id].astro',
    'src/pages/skills/index.astro',
    'src/pages/skills/[id].astro',
    'src/pages/404.astro',
  ]
---

# Gallery & Skill Showcase (`web/`)

- **Mode:** Experience
- **Scope:** `/`, `/cases/[id]`, `/skills`, `/skills/[id]`, `/404`
- **Audience & Job:** AI visual creators, art directors, and builders inspecting finished full-bleed renders, comparing Reference-vs-Replica diffs, copying universal English prompts, and installing standalone `SKILL.md` playbooks.
- **Constraints:** Light-first with seamless Light/Dark toggle; pure monochrome achromatic chrome (zero red or blue primary); zero dead-end / zero-match filter options; self-hosted purposeful web fonts; GitHub header link rendered as a circular icon button matching the theme toggle; preserve all routes, R2 media pipeline, lightbox, comparison slider, copy commands, and MIT + CC BY 4.0 footer notice.

## Direction contract

- **THESIS:** A borderless visual inspiration stream where full-bleed AI renders carry 100% of the chromatic weight, refusing dark crimson-and-neon prompt templates and heavy bordered card cages.
- **OWN-WORLD:** Pure monochrome achromatic chrome in light (`#fafaf9` alabaster ground, `#efefeb` whisper pill surface, `#111110` carbon ink, `#5d5d57` muted slate) and dark (`#0c0c0b` matte obsidian, `#171715` tonal surface, `#f4f4f1` chalk ink, `#9c9c94` muted stone), paired with `Bricolage Grotesque` display, `Figtree` body, and `JetBrains Mono` CLI/prompt typography — zero card borders on gallery plates, circular tonal icon buttons for theme switching and GitHub.
- **STORY:** Visitors see four full-bleed renders immediately in an asymmetric stream, filter cleanly without hitting empty states, inspect full frames or Reference-vs-Replica diffs, copy any compiled prompt or `npx` install command in one click, and read standalone `SKILL.md` playbooks.
- **FIRST VIEWPORT:** Borderless 64px header (`image-skills` wordmark left, `Gallery`/`Skills` pill nav center, compact CLI copy pill + circular Light/Dark toggle icon button + circular GitHub icon button right); single-row opening bar (`Universal prompts, proven in full bleed.` left, populated skill filter pills right); immediately opening into the borderless asymmetric multi-artwork stream filling ~75% of the viewport.
- **FORM:** Gallery Flow (`r2-canvas`, round 2 assigned slot 1 of 3), `seed:6fad7fbc8fa72e26`.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
