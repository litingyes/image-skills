---
title: Ink-Epic Style Transfer (Harbor Cyclist)
summary: Demonstrates image-reverse in style-only mode — stripping every historical warrior noun and reapplying bold ink contours, oil-impasto grit, and crimson focal restraint to a modern twilight harbor scene.
skill: image-reverse
shotType: style-extraction
aspectRatio: '16:9'
tags:
  - style-only
  - diff-revision
  - color-restraint
  - ink-line
  - rim-light
prompt: Wide-angle 16:9 full-bleed illustration of a lone cyclist paused beside a weathered iron railing on a rain-slicked harbor overpass at twilight, holding one hand on the handlebar while leaning slightly into the wind. A motion-blurred red scarf streams diagonally across the extreme foreground edge toward distant harbor crane silhouettes shrouded in drifting coastal mist. Rendered with bold variable-weight black hand-inked brush contours fused with thick directional impasto oil shading across wet asphalt, steel girders, and churning clouds — visibly hand-brushed matte energy, zero flat cel-shaded anime and zero glossy 3D CG plastic. Restrained obsidian, charcoal, and deep slate-teal tones dominate eighty percent of the frame, punctuated sharply by the vivid crimson-vermilion scarf and a narrow warm amber horizon break carving strong backlit rim highlights along the cyclist, wheel spokes, and damp rail. Edge-to-edge full-bleed artwork, zero text, zero watermarks, zero borders.
breakdown:
  - Subject-bleed check stripped all armor, bows, swords, cavalry, and desert terms before inserting the cyclist and harbor overpass.
  - 'Preserved the exact visual DNA tracks: variable-weight black brush contours, coarse impasto strokes, 80% dark slate-teal/obsidian mass, and 15–20% crimson focal spark.'
  - Re-mapped the foreground motion anchor cleanly from silk ribbon to a wind-whipped red scarf over coastal mist.
  - Closed with full-bleed edge hygiene and anti-plastic matte texture guards.
vetoNotes:
  - Scan nouns to confirm zero reference artifacts (no armor, horses, canyon cliffs, or ancient weapons leaking into the harbor).
  - Verify the cyclist's wet steel overpass catches directional amber rim glints rather than turning flat neon red.
  - When comparing replica vs reference, lock matching camera angle and scarf arc inside the Preserve-List before patching texture drift.
media:
  status: pending
  alt: Wide-angle ink-and-impasto twilight harbor scene showing a lone cyclist with a wind-swept crimson scarf
  palettePreview:
    - '#0d1519'
    - '#242c33'
    - '#d28b3b'
    - '#c93326'
comparison:
  preserveList:
    - Wide-angle low horizon staging with sweeping diagonal foreground motion element
    - Crisp backlit silhouette carved by a narrow warm amber horizon break
    - Restrained 80% obsidian/slate-teal shadow mass opposing a single crimson accent
    - Bold variable-weight black brush contours paired with coarse impasto cloud strokes
  deltaNotes:
    - 'Medium drift: replace "detailed digital illustration" with "directional impasto oil shading and dry-brush ink contours — zero glossy 3D sheen".'
    - 'Color spill: pull excessive red saturation off wet asphalt and railings back into charcoal and deep slate-teal reflections.'
    - 'Foreground separation: push the red scarf closer to the lens with diagonal motion blur without covering the cyclist profile.'
---

## How `image-reverse` Handled This Case

This showcase combines **two workflows** from `image-reverse`:

1. **`style-only` Extraction:** Decomposes a source visual into 5 decoupled tracks, discards `[Subject & Action]` nouns entirely, and transplants only `[Medium & Rendering]`, `[Lighting & Atmosphere]`, and `[Color Palette & Materials]` onto a completely unrelated modern scene.
2. **Diff-Revision Loop:** Once both a reference image (`referenceKey`) and a generated replica (`outputKey`) are uploaded via `pnpm asset:upload`, this page automatically enables the interactive side-by-side comparison slider while locking the 4 `Preserve-List` clauses against multi-turn drift.
