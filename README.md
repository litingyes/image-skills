# image-skills

Scenario-based, zero-dependency **Agent Skills** for modern AI image generation, paired with a curated universal prompt gallery at **[image-skills.litingyes.dev](https://image-skills.litingyes.dev)**.

- **English-first & universal:** Clean natural-language prompts usable across modern image generators — no model-dialect fragmentation, no tag soup, no empty buzzwords.
- **Self-contained & progressive:** Each skill works standalone with bundled rules and curated worked examples loaded on demand to keep agent context lean.
- **Curated gallery & audits:** Browse rendered showcases, prompt breakdowns, veto checklists, and side-by-side style-transfer comparisons at **[image-skills.litingyes.dev](https://image-skills.litingyes.dev)**.

## Install

Install the entire pack or a single standalone skill:

```bash
# Install all skills
npx skills add litingyes/image-skills

# Install a specific skill
npx skills add litingyes/image-skills --skill song-dynasty
npx skills add litingyes/image-skills --skill ming-dynasty
npx skills add litingyes/image-skills --skill guofeng-ink-epic
npx skills add litingyes/image-skills --skill guofeng-3d-cg
npx skills add litingyes/image-skills --skill image-reverse
```

## Skills

| Skill                                                    | Axis         | Focus                                                                              | Output Guarantee                                                                                                                                       |
| -------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`song-dynasty`](./skills/song-dynasty/SKILL.md)         | Era Canon    | Northern & Southern Song costume tailoring and _Yingzao Fashi_ architecture        | Default `9:16` 35mm natural-light analog film with `85/15` celadon/ink restraint; composes cleanly with style skills via `style_override`              |
| [`ming-dynasty`](./skills/ming-dynasty/SKILL.md)         | Era Canon    | Ming _zhuanghua_ brocade tailoring plus palace, mansion & Jiangnan architecture    | Default `9:16` 35mm natural-light analog film with `75/25` deep-to-gleam sculpted light & anti-Qing guards; composes cleanly via `style_override`      |
| [`guofeng-ink-epic`](./skills/guofeng-ink-epic/SKILL.md) | Render Style | Dynasty-agnostic `21:9` Chinese historical & wuxia ink-line painterly epic artwork | Bold hand-inked contours + impasto oil shading, `80/20` dark-to-accent restraint (default crimson), full-bleed with zero text/seals; pairs with eras   |
| [`guofeng-3d-cg`](./skills/guofeng-3d-cg/SKILL.md)       | Render Style | Next-gen `16:9` stylized semi-realistic 3D Chinese fantasy & folklore character CG | Unified Xianxia 3D-CG & luminous 2.5D painterly close-ups with haute-couture filigree/scales/plumes, tilted edge-bleed, milky backlit haze & zero text |
| [`image-reverse`](./skills/image-reverse/SKILL.md)       | Render Style | Pure `style-only` visual DNA extraction from reference images                      | Transfers medium physics, linework, grain, lighting, and palette ratios onto new subjects or `[INSERT SUBJECT]` templates with zero subject bleed      |

Every `SKILL.md` follows a crisp 4-section contract: **Scope & Boundaries**, **Input Contract**, **Prompt Compiler**, and **Veto Checklist**.

## Example Prompts

Once installed, invoke a skill directly with your request:

- **Song dynasty natural-light film (`song-dynasty`):**
  > Create a 9:16 portrait of a Song dynasty woman in a moon-white silk beizi and pleated baidiequn standing beneath rain-washed Yingzao Fashi gray timber eaves overlooking misty bamboo.
- **Ming dynasty natural-light film (`ming-dynasty`):**
  > Create a 9:16 portrait of a Ming imperial guard in an obsidian-and-crimson feiyufu brocade yisan robe and winged wushamao cap standing beside snow-dusted cinnabar palace walls.
- **Cross-axis composed (`ming-dynasty` + `guofeng-ink-epic`):**
  > Compose `ming-dynasty` architectural and costume canon with `guofeng-ink-epic`: a 21:9 ink-line impasto keyframe of a lone Ming guard bracing on glazed double-eave palace roofs above weathered cinnabar walls in a vermilion dusk storm.
- **Guofeng ink-line keyframe (`guofeng-ink-epic`):**
  > Create a 21:9 ink-line painterly illustration of a lone Tang-dynasty archer holding a narrow frontier canyon at dusk, wind sweeping a crimson scarf against obsidian cliffs.
- **Guofeng 3D fantasy CG (`guofeng-3d-cg`):**
  > Create a 16:9 stylized semi-realistic 3D Chinese fantasy CG portrait of a serene forest spirit maiden with translucent silver-white hair leaning beside a realistic white stag under dappled sunlit mist.
- **Style-only transfer (`image-reverse`):**
  > Extract only the rendering medium, linework, lighting, and color ratios from this reference image, and apply that style to a quiet neighborhood espresso bar at dawn — zero subject bleed.
- **Reusable style template (`image-reverse`):**
  > Bottle the pure visual style DNA of this attached painting into a universal `[INSERT SUBJECT]` prompt template with explicit anti-drift medium guards.

## Contributing & Maintenance

For repository layout, skill syncing and evals, and gallery maintenance, see [AGENTS.md](./AGENTS.md).

## License

- **Code & Skills (`skills/`, `scripts/`, `web/`):** Licensed under the [MIT License](./LICENSE).
- **Prompts & Gallery Media (`content/`, showcase imagery):** Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (attribution required with a link back to this repository).
