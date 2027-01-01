# image-skills

Scenario-based, zero-dependency **Agent Skills** for modern AI image generation, paired with a curated universal prompt gallery at **[image-skills.litingyes.dev](https://image-skills.litingyes.dev)**.

- **English-first & universal:** Clean natural-language prompts usable across modern image generators — no model-dialect fragmentation, no tag soup, no empty buzzwords.
- **Self-contained & progressive:** Each skill works standalone with bundled rules and 10 curated worked examples loaded on demand to keep agent context lean.
- **Curated gallery & audits:** Browse rendered showcases, prompt breakdowns, veto checklists, and side-by-side comparisons at **[image-skills.litingyes.dev](https://image-skills.litingyes.dev)**.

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

| Skill                                                    | Focus                                                                                   | Output Guarantee                                                                                                                      |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| [`guofeng-ink-epic`](./skills/guofeng-ink-epic/SKILL.md) | Chinese historical, wuxia, and mythological ink-line painterly epic illustrations       | Bold hand-inked contours + impasto oil shading, 80/20 obsidian-to-crimson restraint, full-bleed artwork with zero text or calligraphy |
| [`image-reverse`](./skills/image-reverse/SKILL.md)       | Reverse-engineering reference images into decoupled prompts and surgical diff revisions | `full-replica`, `style-only` (zero subject bleed), `composition-only`, plus `Preserve-List` + `Delta Patch` repair loop               |

Every `SKILL.md` follows a crisp 4-section contract: **Trigger & Anti-Trigger**, **Input Contract**, **Prompt Compiler**, and **Veto Checklist**.

## Example Prompts

Once installed, trigger a skill directly with natural language:

- **Guofeng ink-line keyframe (`guofeng-ink-epic`):**
  > Create a widescreen ink-line painterly illustration of a lone Tang-dynasty archer holding a narrow frontier canyon at dusk, wind sweeping a crimson scarf against obsidian cliffs.
- **Style-only transfer (`image-reverse`):**
  > Reverse-engineer the rendering medium, lighting, and color palette of this reference image, and apply only that style to a quiet neighborhood espresso bar at dawn — zero subject bleed.
- **Diff revision (`image-reverse`):**
  > Compare my generated replica against the original reference image, lock what already matches in a Preserve-List, and give me a surgical Delta Patch to fix the mismatched framing and shadow depth.

## Contributing & Maintenance

For repository layout, skill syncing and evals, and gallery maintenance, see [AGENTS.md](./AGENTS.md).

## License

- **Code & Skills (`skills/`, `scripts/`, `web/`):** Licensed under the [MIT License](./LICENSE).
- **Prompts & Gallery Media (`content/`, showcase imagery):** Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (attribution required with a link back to this repository).
