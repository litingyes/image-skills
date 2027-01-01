# image-skills

Scenario-based, zero-dependency **Agent Skills** for modern AI image generation, paired with a curated universal prompt gallery at **[image-skills.litingyes.dev](https://image-skills.litingyes.dev)** and a Cloudflare R2 asset workflow.

- **English-first & universal:** Compiles clean natural-language prompts directly usable across modern image generators — no model-dialect fragmentation, no tag soup, no empty buzzwords.
- **Self-contained skills:** `shared/` acts as the single source of truth for cross-skill rules, and `content/cases/` acts as the single source of truth for curated worked examples. Vite+ pre-commit hooks automatically sync declared primitives/checklists into `skills/<slug>/references/shared/` and generate progressive-disclosure `skills/<slug>/references/examples/` (`INDEX.md` + split group files) so every skill works standalone with lean context loading.
- **Static gallery + Docs:** Astro 7 + Tailwind CSS v4 + Preact islands deployed to Cloudflare Workers Static Assets, with images hosted on Cloudflare R2 to keep the Git repository lightweight.

## Install Skills

Install the entire pack or a single standalone skill:

```bash
# Install all skills
npx skills add litingyes/image-skills

# Install a specific skill
npx skills add litingyes/image-skills --skill guofeng-ink-epic
npx skills add litingyes/image-skills --skill image-reverse
```

## MVP Skills

| Skill                                                    | Focus                                                                                   | Output Guarantee                                                                                                                      |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| [`guofeng-ink-epic`](./skills/guofeng-ink-epic/SKILL.md) | Chinese historical, wuxia, and mythological ink-line painterly epic illustrations       | Bold hand-inked contours + impasto oil shading, 80/20 obsidian-to-crimson restraint, full-bleed artwork with zero text or calligraphy |
| [`image-reverse`](./skills/image-reverse/SKILL.md)       | Reverse-engineering reference images into decoupled prompts and surgical diff revisions | `full-replica`, `style-only` (zero subject bleed), `composition-only`, plus `Preserve-List` + `Delta Patch` repair loop               |

Every `SKILL.md` follows a crisp 4-section contract: **Trigger & Anti-Trigger**, **Input Contract**, **Prompt Compiler**, and **Veto Checklist**.

## Repository Layout

```text
image-skills/
├── config/storage.json            # Cloudflare R2 bucket, accountId, and CDN domain defaults
├── shared/                        # Single source of truth for cross-skill rules
│   ├── primitives/                # camera-framing, dramatic-lighting, composition-depth
│   └── veto-checklists/           # universal-anti-slop
├── skills/                        # 100% self-contained standalone skill packages
│   ├── guofeng-ink-epic/
│   └── image-reverse/
├── content/cases/                 # Single data source for gallery showcase & veto audits
├── evals/triggers.json            # Positive and near-miss negative trigger suites
├── scripts/                       # sync-skills, check-evals, upload-asset (WebP/AVIF -> R2)
├── web/                           # Astro 7 + Tailwind v4 + Preact gallery (Cloudflare Workers)
├── vite.config.ts                 # Vite+ fmt (Oxfmt), lint (Oxlint), and staged git hooks
└── LICENSE                        # MIT (Code & Skills)
```

## Development & Git Hooks (`vite-plus`)

This repository uses **Vite+ (`vp`)** for formatting, linting, and native Git pre-commit hooks (`vp staged` via `pnpm prepare`):

```bash
pnpm install        # Installs deps and enables .vite-hooks/pre-commit via `vp config`
pnpm run check      # Runs Oxfmt format check + Oxlint
pnpm run fmt        # Formats repository files with Oxfmt
pnpm run skills:sync  # Manually syncs shared/ and content/cases/ -> skills/*/references/{shared,examples}/
pnpm run skills:eval  # Validates skill structure, links, sync freshness, example anchors, triggers, and prompts
```

On commit, `vp staged` automatically:

1. Syncs and stages `skills/*/references/shared/` and `skills/*/references/examples/` whenever any file under `shared/`, `skills/`, or `content/cases/` changes.
2. Runs `vp check --fix` across staged code, config, JSON, CSS, YAML, and Markdown files.

## Cloudflare R2 Asset Pipeline

Gallery images are stored in Cloudflare R2 bucket **`image-skills`** and served via **`https://cdn.image-skills.litingyes.dev`** (configured in `config/storage.json`; edge caching is handled by the R2 custom domain).

1. Authenticate with Cloudflare once using `cf` (reuses the same login used to deploy Workers — no R2 S3 API keys or `.env` needed locally):

```bash
pnpm exec cf auth login
```

_(For headless or CI uploads, set `CLOUDFLARE_API_TOKEN` instead — see `.env.example`.)_

2. Encode and upload a local rendered image (auto-rotated, EXIF stripped, 2000px WebP + AVIF + 800px thumbnail):

```bash
# Test encoding and print target R2 keys and CDN URLs locally (no login required)
pnpm asset:upload path/to/render.png --case crimson-vanguard-closeup --dry-run

# Upload all 3 variants directly to R2 via `cf r2 objects put`
pnpm asset:upload path/to/render.png --case crimson-vanguard-closeup

# Upload a reference image for image-reverse comparison sliders
pnpm asset:upload path/to/ref.png --case ink-epic-style-transfer --role reference
```

3. Paste the printed `media:` fields into `content/cases/<case-slug>.md`. The gallery reads `https://cdn.image-skills.litingyes.dev` directly from `config/storage.json` (overridable via `PUBLIC_ASSET_BASE_URL`).

## Gallery Site (Astro + Cloudflare Workers)

Static Workers deployment is configured in [`web/cloudflare.config.ts`](./web/cloudflare.config.ts) and published via `cf deploy ./dist`:

```bash
pnpm run dev        # Start local Astro dev server
pnpm run build      # Build static site into web/dist/
pnpm run preview    # Preview the built site locally

# Deploy static assets to Cloudflare Workers with cf
pnpm run deploy
# Or directly: pnpm --filter @image-skills/web run deploy
```

## License

- **Code & Skills (`skills/`, `scripts/`, `web/`):** Licensed under the [MIT License](./LICENSE).
- **Prompts & Gallery Media (`content/`, R2-hosted showcase imagery):** Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (attribution required with a link back to this repository).
