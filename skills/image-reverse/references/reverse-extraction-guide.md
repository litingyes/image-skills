# Style-DNA Extraction Guide & Bleed Traps

Use this guide to extract pure, transferable visual style DNA from visible pixels without drifting into vague adjectives or leaking reference subjects. For worked `style-only` benchmarks, consult [`style-only.md`](./examples/style-only.md).

## 1. Medium-Specific Physical Signatures

| Medium Family                           | Positive Physical Cues (Medium, Line, Grain, Palette, Light)                                                                                                                                                                                                                                                                                                                                                                         | Explicit Anti-Drift Guards (Pick 1–2)                                                                                               |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Woodblock / Printmaking**             | Uniform fine hand-carved black key-block outlines, flat matte mineral pigment blocks with horizontal wood-grain rubbing texture, seamless _bokashi_ tonal washes, visible aged mulberry _washi_ paper fibers, restrained mineral palette (Prussian indigo, slate teal, raw ochre, aged cream). Keep architectural staging simple so generous uninked paper reserves and flat pigment planes survive — avoid dense prop overcrowding. | `zero photographic lens blur`, `zero glossy 3D CG plastic sheen`, `zero outer white paper margins`                                  |
| **Opaque Matte Gouache**                | Thick chalky opaque matte brushstrokes with dry-brushed feathered transitions, chunky simplified color planes separated solely by neighboring value shifts resting on heavyweight cold-press paper tooth, nostalgic muted earth/pastel harmonies. Never overcrowd fine architectural details or sneak dark umber recess/seam line strokes into the description — both push models into drawing thin outlines on edges and railings.  | `strictly zero black outlines, zero ink contour lines, zero drawn dark linework`, `zero glossy CGI plastic sheen`, `zero neon glow` |
| **Hand-Inked Oil Impasto**              | Bold variable-weight black hand-inked brush contours fused with coarse directional oil-impasto brushwork and dry-brush surface grain, 80%+ restrained dark/earth shadow mass isolating one high-contrast focal accent, crisp directional rim light against cool shadows                                                                                                                                                              | `zero flat cel-shaded anime`, `zero glossy 3D CG plastic`                                                                           |
| **Analog Film / Editorial Photography** | Natural optical falloff at a realistic focal length, honest matte surface reflectance, subtle film grain anchored in deep shadows, restrained single-source or dual color-temperature practical light split, grounded highlight roll-off                                                                                                                                                                                             | `zero illustration outlines`, `zero synthetic plastic skin smoothing`, `zero artificial HDR halos`                                  |
| **Watercolor / Ink Wash**               | Translucent layered pigment washes with pooled drying backruns, damp wet-into-wet color bleeding fading into warm cold-press cotton paper reserves, delicate calligraphic dry-brush edge variance, high negative-space value balance                                                                                                                                                                                                 | `zero heavy opaque acrylic impasto`, `zero uniform digital vector gradients`, `zero crisp hard 3D shadows`                          |

## 2. Subject-Bleed & Genre-Gravity Traps

During `style-only` extraction, subject nouns frequently hide inside "style" or "lighting" phrases. Always rewrite them as neutral physics and add a **3-noun bleed fence** (`zero <motif 1>, zero <motif 2>, zero <motif 3>`) right before clean-frame closure when the source genre has strong gravity.

- **Bad:** `"weathered bronze armor lighting with dusty battlefield haze and swirling dragon clouds"` (leaks armor, battlefield, dragon)
- **Good:** `"restrained charcoal and weathered ochre palette with dusty atmospheric haze, crisp warm rim highlights, and swirling dry-brush storm textures — zero ancient armor, zero battlefield weapons, zero dragons"`

- **Bad:** `"coastal wave woodblock rhythm with curling foam blues framing the main subject"` (leaks waves and sea foam into an indoor café!)
- **Good:** `"uniform fine black key-block outlines with flat Prussian indigo and aged cream mineral pigment blocks — zero ocean waves, zero coastal pines, zero wooden boats"`

- **Bad:** `"storybook autumn birch warmth casting cozy cottage glow over the dome"` (leaks birch trees and cottages into a sci-fi greenhouse!)
- **Good:** `"thick chalky matte gouache planes in dusty terracotta, golden ochre, and sage green with soft ambient daylight — zero stone cottages, zero birch trees, zero rural dirt paths"`

## 3. Curated `style-only` Examples

All worked `style-only` cases are maintained in `content/cases/` and auto-synced into [`./examples/style-only.md`](./examples/style-only.md):

- [Style-Only Transfer (Zero Subject Bleed)](./examples/style-only.md)
