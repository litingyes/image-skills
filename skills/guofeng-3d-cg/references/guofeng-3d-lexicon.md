# Guofeng 3D CG Visual Lexicon

Use this reference to pick concrete physical materials, differentiated BJD-cinematic facial archetypes, dramatic chiaroscuro lighting physics, and enveloping motif staging when compiling prompts in `guofeng-3d-cg`. Select only the descriptors belonging to the current subject — piling every ornament into one prompt causes visual noise. For full worked examples, consult the [Curated Examples Index](./examples/INDEX.md) and open **only the single matching group file**.

## 1. Rendering, Optics & Material Contrast Vocabulary

The signature appeal of `guofeng-3d-cg` comes from pairing **idealized young-adult porcelain-SSS facial sculpting** with **physically tactile, near-realistic world and garment materials** inside **high-contrast backlit chiaroscuro**:

- **Facial Craft & Skin Physics:** slender late-teen / young-adult East Asian BJD-cinematic bone structure (delicate oval or V-line jaw, finely sculpted narrow nose bridge, expressive smoky-lined eyes — never childish or cartoon round cheeks); soft satin-porcelain or luminous jade-matte skin with gentle subsurface scattering (SSS) warming ear rims, nose bridge, cheekbones, collarbones, and bare shoulders, accented by **fine directional dewy specular highlights** on shoulder curve, collarbone, nose bridge, and lower lip (neither flat matte clay nor oily plastic mannequin); translucent multi-layered irises with crisp specular catchlights; feathery sculpted lashes; delicate curled baby-hair tendrils and razor-thin backlit hair filaments lifting across the frame.
- **Cinematic Optics & Light-Shadow Physics:** high-contrast bright-to-dark chiaroscuro modeling pairing **one blazing luminous light anchor** (overexposed backlit veiling glare, diagonal dappled canopy sun patches, molten internal lantern firelight, or one single natural metal-hairpin starburst glint) against **deep cool or charcoal shadow falloff** across the far cheek, under-chin, and background depth pocket; dreamy optical halation and bloom spilling across razor-thin backlit hair strands and translucent silk rims; heavy `85mm f/1.4` shallow depth-of-field bokeh melting foreground ribbons/feathers and deep backdrops cleanly.
- **Tactile Realistic World & Costume Materiality:**
  - _Fauna & Organic Detail:_ fine individual animal fur strands (white stag muzzle, soft velvet ears, dark moist nose, branching antlers beaded with dew, moss, and tiny forest blossoms), iridescent layered peacock or phoenix feather barbs and metallic eyespots catching cool rim highlights.
  - _Metalwork & Jewelry:_ hand-hammered antique gold and bronze filigree crowns, sculpted lotus armlets, stacked mismatched wrist bangles, open-work bird-crest waist armor, inlaid turquoise, red coral, jadeite, and lustrous baroque pearls, delicate swaying hairpin tassels, fuzzy velvet silk pom-poms, and tiny antique brass bells.
  - _Textiles & Translucent Craft:_ crisp damask silk brocade with raised metallic frog clasps, layered translucent dyed organza and sheer painted Dunhuang silk ribbons with visible light transmission, hand-painted iridescent opalescent silk-and-bamboo fish-dragon lantern scales lit vividly from an internal warm flame.
- **Explicit Anti-Drift Contrast:** physically-based stylized semi-realistic 3D cinematic rendering with dramatic optical depth of field and atmospheric halation. Always pair with explicit negative guards: `zero stylized cartoon 3D, zero Pixar or Disney animation proportions, zero chibi round cheeks, zero flat overcast studio lighting, zero flat cel-shaded anime fills, zero black outlines, zero oily plastic mannequin sheen, zero neon glow, zero cheap floating magic sparkle clutter, zero studio cosplay photography`.

## 2. Anti-Clone Facial Archetypes

Avoid generic interchangeable AI faces and childish cartoon drift by explicitly anchoring one distinct slender late-teen / young-adult facial and makeup profile tied to the subject's temperament:

| Facial Archetype    | Best For                                       | Eyes, Brows & Gaze                                                                                 | Skin, Makeup & Hairline Signature                                                                                                                                            |
| ------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sylvan-serene`     | Forest spirits, deer/fauna deities, healers    | Closed or dreamy half-lidded eyes, whisper-thin soft brows, tranquil serene hush                   | Pale translucent porcelain BJD-cinematic skin, tiny pearl-white cheek dots, muted mist-rose lips, long gossamer translucent silver-white hair with dewy moss buds            |
| `celestial-poised`  | Dunhuang Apsaras, pipa musicians, court angels | Elongated almond eyes, warm cinnabar-ochre eyeshadow with fine gold-leaf shimmer, poised gaze      | Satin-ivory skin with warm SSS and directional dewy shoulder specular gleam, terracotta-vermilion lips, coral-and-turquoise forehead medallion, coiled cloud-bun with wisps  |
| `festive-vivacious` | Folklore maidens, lantern dancers, youth       | Crisp upturned crimson-tinted almond eyes, subtle smoky dark lower-lid liner, poised slight smile  | Slender late-teen/young-adult V-line jaw and narrow nose bridge (zero round cartoon cheeks), delicate gold-leaf cheek filigree, floral _huadian_, glossy ink-black braids    |
| `sovereign-aloof`   | Mythic avian, dragon, or celestial sovereigns  | Sharp upturned phoenix eyes with luminous emerald, sapphire, or amber iris glint, regal calm poise | Cool jade-porcelain slender bone structure, sculpted high brows, mineral-pigment feathered temple paint with central teardrop gem, sweeping high bun and backlit razor wisps |

## 3. Lighting & Mood Presets (Chiaroscuro & Atmosphere Matrix)

Every mood must name **BOTH** its **Blazing Light Anchor** AND its **Shadow / Atmospheric Depth Anchor** so renders hold rich mood and cinematic contrast rather than flat overcast grey:

| Mood Preset          | Blazing Light Anchor                                                                                                       | Shadow / Atmospheric Depth Anchor                                                                                | Optics & Value Balance                                                                                |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `luminous-mist`      | Blazing upper-back pale silver-white mist + single natural gilded-hairpin starburst glint / dreamy bloom (default)         | Deep shadowed slate-emerald lower edge and background plumage with heavy `f/1.4` bokeh falloff                   | ~60% luminous mist & cool shadow split, ~30% iridescent motif hues, ~10% sharp gold/hairpin gleam     |
| `dappled-sylvan`     | Dramatic diagonal shafts of overhead canopy sunlight casting crisp golden-ivory dappled sun spots + white-hair rim bloom   | Cool velvety slate forest shadow across shaded facial plane, neck crease, and lower white-stag muzzle            | ~55% cool-slate & mossy shadow depth, ~35% sunlit ivory-gold patches & fur, ~10% warm antique bronze  |
| `celestial-backglow` | Overexposed blinding pale-ivory sky veiling glare piercing wide painted silk ribbons + raking dewy shoulder specular sheen | Rich sculpted warm-dark shadow under chin, bent arm, coiled hair underside, and antique carved sandalwood _pipa_ | ~58% blazing sky glare & shadow contrast, ~34% glowing cinnabar/ochre/teal silk, ~8% aged gold        |
| `lantern-halation`   | Blazing pale backlit fog shaft slicing translucent pearl tail fins + molten warm amber-orange dragon-mouth flame           | Deep moody charcoal-obsidian twilight mist on opposite side + cool shadow falloff across far cheek/collarbone    | ~55% smoky charcoal twilight & mist shaft, ~35% illuminated iridescent scales, ~10% molten flame/gold |

**Avoid:** flat overcast grey walls, literal fluffy daytime cartoon clouds, competing multicolor neon washes, scattering cheap floating sparkle/confetti orbs across the background, or blasting direct flat ring-light/flash onto the face like a studio cosplay photo.

## 4. Enveloping Motif Framing, Lens & Hand Choreography

- **Default Aspect & Scale:** `16:9` widescreen full-bleed medium close-up or waist-up/bust-up three-quarter turn (override cleanly to `3:4` or `9:16` only when requested by the user). For tall coiled hair buns or soaring crowns, pull back to a waist-up medium portrait positioned slightly lower in the frame with `~15%` open upper breathing room so crowns and hair loops never touch the top edge.
- **Enveloping Signature Motif Rule:** Wrap the character inside **ONE monumental curving Eastern motif** forming an S-curve or crescent frame across the `16:9` canvas:
  - A sweeping illuminated heirloom fish-dragon lantern arcing above and behind the shoulders on a slender bamboo pole.
  - A life-size realistic white stag leaning cheek-to-cheek with branching dew-laced antlers framing both sides.
  - A carved antique sandalwood _pipa_ angled behind the back with soaring translucent painted Dunhuang silk ribbons.
  - An expansive fan of realistic iridescent peacock tail feathers arching behind the shoulder and drifting into foreground depth.
- **Lens & Depth Hierarchy:** `85mm f/1.4` cinematic shallow depth of field — razor-sharp focal lock on eyes, filigree headdress, and collarbone specular sheen; foreground ribbon, feather, fin, or foliage edge melted into dreamy parallax blur; dramatic atmospheric shadow-to-glare depth pocket behind the silhouette.
- **Explicit Anatomical Hand Choreography:** Verify left vs. right hands from the **character's actual facing direction** before writing:
  - _Front three-quarter:_ left hand poised delicately beside a gilded crown while right arm sweeps into foreground blur; or both hands gripping a slender lacquered bamboo lantern pole at natural tension.
  - _Back-turned fantan pipa (looking over right shoulder):_ anatomical left hand lifted toward viewer's left steadying the carved _pipa_ pegbox neck while anatomical right hand curves across viewer's right forming a poised five-finger dancer _mudra_ over the strings.
  - _Intimate fauna close-up:_ left fingers resting lightly along a white stag's furry cheek while right palm cradles gently beneath its dark moist muzzle.

## 5. Curated Worked Examples

Curated worked prompt compilations are maintained in `content/cases/` and auto-synced into split, on-demand files under [`./examples/`](./examples/INDEX.md):

- [Mythic Spirits & Fauna](./examples/mythic-spirits.md)
- [Dunhuang Celestial & Ribbons](./examples/dunhuang-celestial.md)
- [Folklore, Heritage & Regalia](./examples/folklore-festive.md)

Open **only the single group file** closest to the current request rather than loading every example at once.
