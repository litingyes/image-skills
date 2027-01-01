# Reverse Extraction Rubric & Bleed Traps

Use this guide to translate visible image pixels into accurate, reproducible natural-language prompts without slipping into vague adjectives or leaking reference subjects. For worked mode examples, consult the [Curated Examples Index](./examples/INDEX.md) and read only the single matching mode file.

## 1. Visual Inspection Rubric

| Visual Axis         | What to Measure                                                              | Concrete Phrasing Examples                                                                      |
| ------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **Linework**        | Presence, weight variance, edge texture, ink color                           | `tapered black brush contours`, `no outlines — edges defined solely by value shift`             |
| **Edge Quality**    | Hard graphic cuts vs painterly broken edges vs optical depth blur            | `crisp foreground eye edges dissolving into loose dry-brush background silhouettes`             |
| **Surface & Grain** | Matte impasto, cold-press paper tooth, clean vector gradient, film grain     | `directional thick oil brushwork with gritty rock texture`, `subtle 35mm shadow grain`          |
| **Sheen Control**   | Matte vs satin vs specular highlights                                        | `matte weathered bronze with pinpoint edge glints — never glossy plastic`                       |
| **Color Ratio**     | Dominant value mass (~70–80%), supporting tone (~15%), accent spark (~5–10%) | `deep obsidian and slate-teal shadows dominating ~80%, single sharp crimson accent ~15%`        |
| **Light Geometry**  | Direction, hardness, color temperature, shadow fill                          | `low backlit fiery horizon carving hard amber rim highlights against cool indigo shadows`       |
| **Camera Cue**      | Horizon height, foreshortening strength, lens compression, plane count       | `low wide-angle perspective exaggerating an outstretched foreground hand against distant peaks` |

## 2. Subject-Bleed Traps to Watch For

When running **`style-only`** mode, watch for hidden subject nouns disguised inside "style" descriptions:

- Bad: `"weathered bronze armor lighting with dusty battlefield haze and swirling dragon clouds"` (leaks armor, battlefield, dragon!)
- Good: `"restrained charcoal and weathered ochre palette with dusty atmospheric haze, crisp warm rim highlights, and swirling dry-brush storm textures"`

- Bad: `"bold calligraphic ink lines depicting ferocious warrior brows and crimson battle silk"` (leaks warrior, brows, silk!)
- Good: `"bold variable-weight black ink contours fused with directional impasto shading, anchored by one high-saturation crimson-vermilion focal accent"`

## 3. Curated Worked Examples

All 10 cross-medium worked cases are maintained in `content/cases/` and auto-synced into split, on-demand files under [`./examples/`](./examples/INDEX.md):

- [Full-Replica Extraction (Cross-Medium)](./examples/full-replica.md)
- [Style-Only Transfer (Zero Subject Bleed)](./examples/style-only.md)
- [Composition-Only Geometry Lock](./examples/composition-only.md)
- [Surgical Diff-Revision Loops](./examples/diff-revision.md)

Open **only the single file** matching the active mode to keep context focused.
