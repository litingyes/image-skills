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
npx skills add litingyes/image-skills --skill guofeng-ink-epic
npx skills add litingyes/image-skills --skill image-reverse
```

## Skills

| Skill                                                    | Focus                                                                     | Output Guarantee                                                                                                                                  |
| -------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`guofeng-ink-epic`](./skills/guofeng-ink-epic/SKILL.md) | `21:9` Chinese historical and wuxia ink-line painterly epic illustrations | Bold hand-inked contours + impasto oil shading, 80%+ dark base with <= 20% single focal accent (default crimson), full-bleed with zero text/seals |
| [`image-reverse`](./skills/image-reverse/SKILL.md)       | Pure `style-only` visual DNA extraction from reference images             | Transfers medium physics, linework, grain, lighting, and palette ratios onto new subjects or `[INSERT SUBJECT]` templates with zero subject bleed |

Every `SKILL.md` follows a crisp 4-section contract: **Trigger & Anti-Trigger**, **Input Contract**, **Prompt Compiler**, and **Veto Checklist**.

## Example Prompts

Once installed, trigger a skill directly with natural language:

- **Guofeng ink-line keyframe (`guofeng-ink-epic`):**
  > Create a 21:9 ink-line painterly illustration of a lone Tang-dynasty archer holding a narrow frontier canyon at dusk, wind sweeping a crimson scarf against obsidian cliffs.
- **Style-only transfer (`image-reverse`):**
  > Extract only the rendering medium, linework, lighting, and color ratios from this reference image, and apply that style to a quiet neighborhood espresso bar at dawn — zero subject bleed.
- **Reusable style template (`image-reverse`):**
  > Bottle the pure visual style DNA of this attached painting into a universal `[INSERT SUBJECT]` prompt template with explicit anti-drift medium guards.

## Contributing & Maintenance

For repository layout, skill syncing and evals, and gallery maintenance, see [AGENTS.md](./AGENTS.md).

## License

- **Code & Skills (`skills/`, `scripts/`, `web/`):** Licensed under the [MIT License](./LICENSE).
- **Prompts & Gallery Media (`content/`, showcase imagery):** Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (attribution required with a link back to this repository).
