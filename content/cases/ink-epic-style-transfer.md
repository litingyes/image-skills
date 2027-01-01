---
title: Ink-Epic Style Transfer & Reverse Replica
summary: End-to-end image-reverse benchmark — first transferring ink-impasto visual DNA onto a modern twilight harbor cyclist, then reconstructing the reference from pure text and closing visual drift in one surgical Diff-Revision pass.
skill: image-reverse
shotType: style-extraction
aspectRatio: '16:9'
skillExample:
  group: style-only
  order: 4
  mode: style-only
  useWhen: Transferring ink-and-impasto visual DNA onto a modern twilight harbor cyclist with zero historical subject bleed, plus diff-revision verification
tags:
  - style-only
  - full-replica
  - diff-revision
  - color-restraint
  - ink-line
  - rim-light
prompt: Wide-angle 16:9 full-bleed illustration shot along a rain-slicked riveted-steel truss overpass at twilight, the camera placed low on the wet deck looking diagonally rightward along a dark weathered iron guardrail toward a misty industrial harbor. A heavy, solid dark steel overhead girder beam anchors the extreme upper-left corner above riveted diagonal bridge struts receding in perspective toward the center horizon. Positioned slightly left of center in three-quarter rear-side profile, a lone cyclist wearing a dark charcoal baseball cap, matte charcoal-slate hooded rain jacket, compact dark backpack, black riding trousers, dark gloves, and dark shoes pauses astride a black drop-bar road bike with a translucent bottle mounted inside the frame; his right hand grips the curved drop handlebar while his left hand braces forward on the damp rusted top rail, head turned cleanly in right profile gazing out over the bay. From his neck, a long deep crimson-red scarf billows backward to the left, its upper tail fraying near the bridge strut while its broader lower tail drifts diagonally toward the lower-left deck edge, softening into feathered deep-crimson painterly mist over wet puddles rather than shooting harshly off the corner. Below and beyond the overpass in dense drifting coastal mist, container ships rest in dark harbor water flanked by low brick warehouses and three slender, rhythmic gantry crane silhouettes lining the right horizon beneath dense, brooding dark storm clouds. Rendered with bold variable-weight black hand-inked brush contours locking the bridge girders, rivets, bicycle spokes, jacket creases, and guardrail edges, fused with rich, thick directional oil-impasto brushwork across deep moody storm clouds, foggy shoreline, and shimmering dark wet puddles — deeply textured traditional oil-and-ink atmosphere, zero flat cel-shaded anime and zero glossy 3D CG plastic. Over eighty percent deep obsidian, dark espresso-charcoal shadows, weathered rust-iron, and moody slate-teal tones contrasted sharply by the deep blood-crimson scarf and a narrow glowing amber sunset break low along the right-center horizon, casting warm rim highlights across the railing edge, puddles, cyclist cap, and harbor water. Edge-to-edge full-bleed artwork, zero text, zero watermarks, zero borders, zero black letterbox bars.
breakdown:
  - 'Track extraction locked exact composition geometry: heavy left-upper girder frame, diagonal guardrail, rear-side cyclist profile, and misty container harbor.'
  - 'Pure text-only reconstruction (no reference image attached) reproduced the overpass perspective, road bike anatomy, and streaming red scarf arc on the first attempt.'
  - 'One surgical Diff-Revision pass closed the 3 biggest gaps: deeper obsidian storm density, blood-crimson scarf softening into wet puddles, and three slim gantry cranes.'
  - Closed with full-bleed edge hygiene and anti-plastic matte oil-and-ink texture guards.
vetoNotes:
  - Verify zero historical subject bleed in the harbor scene (no armor, horses, canyon cliffs, or ancient weapons).
  - Confirm the patched replica retains dark espresso-charcoal shadows and matte impasto clouds rather than drifting lighter/cleaner comic gray.
  - Ensure all Preserve-List geometry clauses (cyclist stance, railing perspective, amber horizon break) remain intact across revisions.
media:
  status: ready
  referenceKey: cases/ink-epic-style-transfer/reference.webp
  outputKey: cases/ink-epic-style-transfer/output.webp
  width: 1344
  height: 756
  alt: Side-by-side comparison of the twilight harbor cyclist reference and the text-only image-reverse patched replica
  palettePreview:
    - '#0d1519'
    - '#242c33'
    - '#d28b3b'
    - '#c93326'
comparison:
  preserveList:
    - Low wide-angle riveted-steel truss overpass perspective receding along a weathered guardrail
    - Lone cyclist in dark cap and matte jacket with right hand on drop bar and left hand bracing the rail
    - Narrow glowing amber sunset break low along the right-center horizon over misty harbor water
    - Bold variable-weight black ink contours fused with directional oil-impasto storm clouds
  deltaNotes:
    - 'Shadow density & medium grit: deepened slate-gray clouds and wet asphalt back to obsidian/espresso-charcoal with richer oil-impasto brushwork.'
    - 'Scarf color & tapering: shifted bright orange-red streaks shooting off the corner into a deep blood-crimson scarf softening into wet puddle mist.'
    - 'Silhouette framing: anchored a heavy solid overhead girder in the upper-left corner and refined the right horizon to three slim rhythmic gantry cranes.'
---

## How `image-reverse` Produced This Comparison

Drag the slider above to compare the **Reference** (`style-only` transfer rendered from scratch) against the **Replica** (reconstructed purely from text with **no reference image attached**):

1. **5-Track Decomposition (`full-replica`):** Extracted subject posture, camera height, truss girder perspective, impasto brushwork, and 80/20 dark-to-crimson lighting balance into one universal prompt.
2. **Surgical Diff-Revision Loop:** Attempt 1 nailed the pose, perspective, and bike silhouette immediately, but drifted slightly lighter/flatter in shadow contrast, pushed the scarf off the corner in orange-red, and drew wide lattice cranes. Locking 4 `Preserve-List` clauses and applying only 3 `Delta Patch` edits snapped the patched Replica right back onto the Reference's dark oil-and-ink mood.
