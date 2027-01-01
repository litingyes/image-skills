# Guofeng Ink Epic Visual Lexicon

Use this reference to draw concrete physical nouns and verified brushwork descriptors when compiling prompts in `guofeng-ink-epic`. Pick only the details that belong to the specific scene — stacking every term creates clutter. For full worked prompts, consult the [Curated Examples Index](./examples/INDEX.md) and load only the single matching group file.

## 1. Linework, Brush & Surface Descriptors

- **Contours:** bold variable-weight black ink contours, sharp tapered brush outlines, dry-brush split-bristle hair edges, slashing calligraphic line energy around brows and cheekbones, angular inked jaw and knuckle folds
- **Paint Body:** thick directional impasto oil strokes, gritty dry-brush stone and cloud striations, opaque gouache-like dust layers, raw canvas-like pigment buildup, matte weathered surfaces with selective dark-bronze specular highlights
- **Anti-Drift Contrast:** hand-painted dramatic illustration, visibly brushed rather than smooth airbrushed gradients, zero flat anime cel-shading, zero glossy plastic 3D CG sheen

## 2. Period Chinese Historical & Wuxia Wardrobe (Dynasty-Adaptive)

Adapt garments, armor, and architectural backdrops to the requested Chinese dynasty rather than locking every subject to one era. When strict tailoring or building canon is required, compose with the matching era skill (e.g., `song-dynasty` or `ming-dynasty`):

- **Qin–Han & Tang Armor:** iron lamellar plates laced with knotted cords (default crimson), darkened lacquered leather brigandine, weathered bronze pauldrons with subtle cloud-scroll or taotie relief, broad leather belt plates, bound forearm bracers, riveted scale skirting
- **Song & Ming Historical Attire:** Song restrained _beizi_/_lanshan_ robes, stiff-winged _futou_ caps, heavy infantry lamellar, and gently-pitched gray earthenware _Yingzao Fashi_ eaves; Ming pleated _yisan_ and _feiyufu_ brocade coats, leather-and-jade hoop belts, winged black gauze _wushamao_ over _wangjin_ hairnets, brass-fitted _xiuchundao_ sabers, weathered cinnabar palace walls, and glazed double eaves
- **Cloth & Motion Accents (All Eras):** layered dark indigo or charcoal cross-collar under-tunics, raw off-white inner collar edge, battle-worn hemp sashes, long fluttering silk ribbons, windswept cloak tails with frayed ink-brushed hems
- **Hair & Headgear:** swept-back ink-black hair with loose wind-whipped strands across the forehead, topknot secured by a plain dark bronze or carved wooden hairpin, leather brow band, woven bamboo hat (`douli`), dark iron helmet crest, or era-accurate official cap
- **Props & Weapons:** recurve composite bow with lacquered limbs, wooden quiver with feathered arrow fletching, iron-tipped spears catching sunset glints, straight double-edged `jian`, heavy single-edged war `dao`, or curved Ming `xiuchundao`, carved wooden sand-table frame with miniature silk pennants

## 3. Color & Atmospheric Mood Pairings

| Mood Preset           | Dominant Dark/Base Tones (80%+)                           | Single Focal Accent (<= 20%, default crimson)                | Lighting Character                                      |
| --------------------- | --------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------- |
| `blazing dusk storm`  | Ink-black, dark teal storm clouds, slate cliffs           | Vermilion-crimson sunset break (or molten fire-gold horizon) | Hard low horizon backlight carving dramatic silhouettes |
| `amber dust haze`     | Charcoal iron, dark indigo robes, warm ochre sand fog     | Knotted crimson cords and tiny command flags (or warm amber) | Raking golden side-back sunlight through drifting dust  |
| `blood-ember closeup` | Deep espresso shadows, aged bronze, ash-brown dust haze   | Motion-blurred crimson silk ribbon slashing foreground       | Strong warm-amber rim light grazing brow, nose, eye     |
| `monsoon ink night`   | Wet obsidian, dark pine-green mist, stormy blue-gray rain | Warm lantern amber flame or blade-spark burst (or dark sash) | Sharp warm key/rim separation against cool storm rain   |

## 4. Framing, Lens & Lighting Cues

All defaults below align directly with `guofeng-ink-epic` (`21:9` full-bleed widescreen, `80%+` dark/earth value mass).

### Shot Scales & Camera Angles

- **Extreme Close-Up (ECU):** Forehead-to-chin or eye-band crop across the `21:9` width; isolates fierce gaze, angular ink brows, skin brush grain, and passing foreground streaks.
- **Close-Up (CU):** Head and upper shoulders filling the frame height; keeps expression dominant while revealing lamellar collar armor, cross-collar folds, or weapon hilt cues.
- **Medium Shot (MS):** Waist-up or chest-up staging; balances torso momentum, expressive hands, held blades, and immediate environmental props.
- **Wide Shot (WS) / Extreme Wide Shot (EWS):** Full silhouette or compact airborne hero pitted against towering cliffs, storm clouds, or sweeping cavalry ranks for mythic scale.
- **Angles:** **Low-Angle Heroic** (looking upward to amplify authority and pull storm sky behind the silhouette), **Eye-Level Confrontational** (direct viewer lock), **High-Angle Tactical** (looking downward across sand tables, bridges, or valleys to clarify ranks and geometry).

### Lens Perspective & Composition

- **Wide-Angle Foreshortening (`18mm–28mm` feel):** Exaggerates foreground fists, blades, sand-table edges, or flying silk into dynamic depth spears toward the lens.
- **Standard Cinematic (`35mm–50mm` feel):** Grounded proportions with crisp parallax for interior suspense and duel readability.
- **Telephoto Compression (`85mm–135mm` feel):** Stacks distant mountain strata, armies, banners, and swirling cloud banks tight behind the focal hero.
- **Counter-Diagonals & Silhouette Test:** Cross a sweeping diagonal (billowing travel cloak, silk ribbon, spear shaft, cliff slope, bowline) against the hero's lean. Even reduced to two flat values, limbs, head profile, and weapon outline must read cleanly, with breathing room ahead of the gaze or motion vector.
- **Anti-Symmetry & Hand Choreography:** Favor off-center three-quarter turns and angled torso leans over flat, dead-center frontal mugshots. Name what **both** hands are doing explicitly (left vs. right grip, brace, recoil, or scabbard control) so generators preserve dynamic posture without swapping hands.

### Single Directional Light Discipline

State three facts for the single dominant light source — **direction** (low horizon backlight, raking three-quarter side light, warm tabletop flame), **quality** (hard beam cutting crisp edges vs. dust-softened glow), and **temperature** (warm amber/vermilion dusk vs. cool steel-teal storm or monsoon indigo):

- **Rim Separation:** Carve bright warm edges along cheekbones, hair strands, armor rims, and steel tips against cool deep shadows.
- **Chiaroscuro Hierarchy (`80%+` dark base):** Keep shadows textured and readable (obsidian, dark slate, aged bronze) rather than dead flat black, reserving the brightest highlight pocket solely for the focal silhouette and single accent (`<= 20%`).
- **Background Simplification (Close-Ups & Vistas):** In `heroic-closeup`, keep backgrounds strictly atmospheric (mist, rain streaks, storm clouds) — avoid distant ship fleets or army crowds behind a portrait. In `frontier-vista`, keep foreground anchors minimal rather than stacking busy icicle curtains or prop clutter.
- **Avoid:** Competing studio fill, stacking a bright horizon break against a competing fire/lantern on the same subject, painting a cliché bright round moon disc instead of parted-cloud glow (unless explicitly requested), or glowing rim edges with no visible environmental source.

## 5. Curated Worked Examples

Curated worked prompt compilations are maintained in `content/cases/` and auto-synced into split, on-demand files under [`./examples/`](./examples/INDEX.md):

- [Portraits & Character Focus](./examples/portraits-and-character.md)
- [Tactics, Foreshortening & Duels](./examples/tactics-and-duels.md)
- [Sweeping Vistas & Battlefields](./examples/vistas-and-battlefields.md)

Open **only the single group file** closest to the user's request rather than loading every example at once.
