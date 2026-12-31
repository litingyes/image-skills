# Reverse Extraction Rubric & Worked Examples

Use this guide to translate visible image pixels into accurate, reproducible natural-language prompts without slipping into vague adjectives or leaking reference subjects.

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

## 3. Worked Examples

### Example A — `style-only` Extraction (Applying Epic Ink-Painterly Look to a Modern Subject)

- **Extracted `[Style]` Tracks Only:** Bold variable-weight black brush outlines paired with thick directional impasto oil shading; dark obsidian, charcoal, and slate-teal base values (80%) punctuated by a single vivid crimson-vermilion focal accent (15–20%); strong low-angle warm rim light against deep cool shadow planes; drifting atmospheric haze catching directional light rays; visibly hand-brushed matte finish with zero flat anime cel-shading and zero glossy 3D CG plastic.
- **New Subject:** A lone cyclist paused at a rain-slicked harbor overpass at twilight.
- **Compiled Prompt:**
  > Wide-angle 16:9 full-bleed illustration of a lone cyclist paused beside a weathered iron railing on a rain-slicked harbor overpass at twilight, holding one hand on the handlebar while leaning slightly into the wind. A motion-blurred red scarf streams diagonally across the extreme foreground edge toward distant harbor crane silhouettes shrouded in drifting coastal mist. Rendered with bold variable-weight black hand-inked brush contours fused with thick directional impasto oil shading across wet asphalt, steel girders, and churning clouds — visibly hand-brushed matte energy, zero flat cel-shaded anime and zero glossy 3D CG plastic. Restrained obsidian, charcoal, and deep slate-teal tones dominate eighty percent of the frame, punctuated sharply by the vivid crimson-vermilion scarf and a narrow warm amber horizon break carving strong backlit rim highlights along the cyclist, wheel spokes, and damp rail. Edge-to-edge full-bleed artwork, zero text, zero watermarks, zero borders.

### Example B — Diff-Revision Loop (`reference_image` vs `replica_attempt`)

**Situation:** Replica matches the leaping canyon archer silhouette, blazing sunset break, and dark gorge composition, **but** looks overly glossy/3D-smoothed, flooded all rocks with neon red, and dropped the charging cavalry dust haze in the lower third.

- **`Preserve-List` (Locked Verbatim):**
  1. `Sweeping panoramic extreme wide shot, 21:9 widescreen full-bleed painting`
  2. `a lone armored ancient archer leaps dynamically mid-air from cliff to cliff, crisp backlit silhouette leaning horizontally with bow drawn taut`
  3. `Monumental stratified dark canyon walls plunge symmetrically on both left and right sides`
  4. `swirling ink-teal storm clouds ignited from below by a burning crimson-and-gold sunset horizon`
- **`Delta Patch` (3 Targeted Edits Only):**
  1. **Medium texture:** `"detailed cinematic digital render"` → `"expressive dark hand-inked contours and coarse directional oil-impasto dry-brush strokes — zero glossy 3D CG sheen"`
  2. **Palette restraint:** `"crimson sunset illuminating the canyon red"` → `"over eighty percent deep charcoal cliffs and moody dark teal storm sky contrasted sharply by a narrow molten horizon break"`
  3. **Lower-third depth plane:** `"misty valley floor below"` → `"across the entire lower third, a thunderous charge of dark-silhouetted cavalry surges rightward through heavy rolling ochre dust haze, angled spears catching pinpoint amber glints"`
- **Result:** Return the full prompt with all 4 `Preserve-List` clauses untouched and only those 3 clauses swapped, minimizing drift on the elements that already succeeded.
