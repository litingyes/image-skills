---
title: Ceramic Tea Still Life
summary: Wabi-sabi editorial still-life replica preserving unglazed stoneware texture, bamboo whisk and scoop staging, soft left window light, and 45% right negative space.
skill: image-reverse
shotType: full-replica
aspectRatio: '16:9'
skillExample:
  group: full-replica
  order: 2
  mode: full-replica
  useWhen: Full-replica extraction of minimalist editorial product or still-life photography with directional window light and intentional negative space
tags:
  - full-replica
  - still-life
  - photography
  - wabi-sabi
  - negative-space
prompt: 'Quiet wabi-sabi editorial still-life photograph, 16:9 widescreen full-bleed frame captured straight-on at low eye-level with natural 85mm lens geometry keeping vertical lines crisp and true. Across the lower third rests a thick rectangular hand-cleft dark charcoal slate slab positioned squarely atop a weathered warm-brown wooden plank table, spanning nearly edge to edge with a sliver of plank exposed on the far left and right. Behind the slate, a softly troweled matte warm putty-gray lime plaster wall fills the entire upper two-thirds with quiet organic surface variation and zero props. Arranged asymmetrically on the left half of the dark slate slab: a heavy handmade dark iron-speckled unglazed stoneware ceramic chawan tea bowl holding freshly whisked pale jade-green matcha microfoam dotted with tiny surface bubbles; positioned directly behind and right of the bowl stands an upright aged golden-tan bamboo chasen whisk bound cleanly with a dark black cotton cord; resting diagonally across the foreground slate directly in front of the whisk lies a slender bent pale bamboo tea scoop curved upward at its left tip. The entire right forty-five percent of both slate slab and troweled plaster wall remains calm, open negative space. Illuminated exclusively by a single soft diffused north-facing window just off-frame left, sculpting delicate wrapping highlights across the raw ceramic rim, fine bamboo tines, matcha foam surface, and cleaved stone edges while throwing gentle elongated shadows rightward. Fine medium-format film grain, honest matte clay and raw wood surfaces, restrained palette of deep charcoal slate, warm putty plaster, muted ochre bamboo, and pale sage-green tea. Strictly zero text, zero stamps, zero logos, zero watermarks, zero borders.'
breakdown:
  - '[Composition & Camera] locked straight-on 85mm geometry, full-width cleaved slate foreground plane, and calm 45% right negative space.'
  - '[Subject & Action] anchored relative triad placement — stoneware chawan left, bamboo chasen mid-rear, diagonal scoop front-center.'
  - '[Color Palette & Materials] captured tactile physical contrast: iron-speckled matte clay, microfoam bubbles, pale bamboo, and troweled lime plaster.'
  - '[Lighting & Atmosphere] single soft left north-window light source produces gentle shadow roll-off without harsh specular glare.'
vetoNotes:
  - Inspect object orientation carefully — in this pure text-only pass, the chasen whisk stood on its tines instead of its solid handle base (a good candidate for a one-line Delta Patch if exact pose matters).
  - Verify troweled plaster wall keeps subtle organic texture rather than banding into flat digital gray.
  - Confirm zero brand stamps, logos, watermarks, or added props inside the right negative space.
media:
  status: ready
  referenceKey: cases/ceramic-tea-still-life/reference.webp
  outputKey: cases/ceramic-tea-still-life/output.webp
  referenceLabel: Reference
  outputLabel: Replica
  width: 1344
  height: 756
  alt: Side-by-side comparison of a wabi-sabi ceramic tea still-life photograph and its pure text-only image-reverse replica
  palettePreview:
    - '#242524'
    - '#6b655c'
    - '#b4aa9a'
    - '#8ea16f'
---

## How `image-reverse` Handled Subtle Orientation

Drag the slider to inspect material fidelity across the **Reference** and pure text-only **Replica**. Almost every cue — slate fracture edges, plaster trowel marks, matcha foam bubbles, wooden table slivers, and 45% right breathing room — reproduced cleanly on pass one.

One authentic detail worth noting: because the original text wrote `upright aged golden-tan bamboo chasen whisk`, the Replica flipped the whisk onto its tines while the Reference rested it on its solid bamboo handle. Specifying `"resting upright on its cylindrical handle base with fanned tines pointing upward"` eliminates that ambiguity immediately.
