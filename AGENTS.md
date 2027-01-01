# AGENTS.md

Maintainer and coding-agent guide for `image-skills`. For user-facing installation and usage, see [README.md](./README.md).

## Architecture & Single Sources of Truth

- **Self-contained skills (`skills/<slug>/`):** Each skill package is 100% standalone and maintains its own instructions, local reference guides, and veto rules directly — there is no cross-skill `shared/` directory.
- **`content/cases/`** is the single source of truth for gallery showcase cases and curated skill examples. Files with a `skillExample` block are compiled into `skills/<slug>/references/examples/` (`INDEX.md` + per-group files when declaring 2+ groups, or a single `<group>.md` directly when declaring 1 group) so each skill stays lean and self-contained.
- **Never hand-edit generated files** under `skills/*/references/examples/`. Edit `content/cases/` (or the `<!-- image-skills:examples ... -->` block in `SKILL.md`) and run `pnpm run skills:sync` (or let the pre-commit hook sync and stage them).
- **`web/`** is an Astro 7 + Tailwind CSS v4 + Preact islands static gallery deployed to Cloudflare Workers Static Assets, with images hosted on Cloudflare R2 to keep the Git repository lightweight.

## Repository Layout

```text
image-skills/
├── AGENTS.md                      # Maintainer & coding-agent guide
├── config/storage.json            # Cloudflare R2 bucket, accountId, and CDN domain defaults
├── skills/                        # 100% self-contained standalone skill packages
│   ├── guofeng-ink-epic/
│   └── image-reverse/
├── content/cases/                 # Single data source for gallery showcase & curated examples
├── evals/
│   ├── suites/                    # Versioned unseen Before-vs-After benchmark suites
│   └── runs/                      # Local gitignored A/B snapshots, outputs, images & HTML reviews
├── scripts/                       # sync-skills, validate-skills, eval-skills, eval-review-html, upload-asset, prune-assets
├── web/                           # Astro 7 + Tailwind v4 + Preact gallery (Cloudflare Workers)
├── vite.config.ts                 # Vite+ fmt (Oxfmt), lint (Oxlint), and staged git hooks
└── LICENSE                        # MIT (Code & Skills)
```

## Skill Authoring & Validation Invariants

Skills are designed for **manual, explicit invocation** rather than global auto-routing across dozens of styles. Frontmatter `description` stays concise (40–320 characters) because it serves directly as both the human-facing catalog summary on `web/` and the skill's capability blurb.

Every `skills/<slug>/SKILL.md` follows a 4-section contract:

1. **Scope & Boundaries** — what the skill handles (`In Scope`) and how to handle out-of-scope requests (`Out of Scope & Handling`).
2. **Input Contract** — parameters, defaults, and missing-input guidance.
3. **Prompt Compiler** — compilation stages plus both **Prompt-only (default)** and **Direct generation** execution modes.
4. **Veto Checklist** — split into **Pre-Flight** (before output or generation, including inline banned slop tokens) and **Render Audit** (after generation or image review).

Skills declare automation metadata using HTML comments in `SKILL.md`:

- `<!-- image-skills:examples ... -->` lists `<group-slug>: <Group Heading>` entries compiled from `content/cases/*.md` into `references/examples/` (`INDEX.md` + per-group files for `>= 2` groups; single `<group>.md` with no `INDEX.md` for `1` group).
- `<!-- image-skills:validate ... -->` (optional) enables declarative static checks in `scripts/validate-skills.ts`. Supported rules: `no-visible-text`.

Key checks enforced by `scripts/validate-skills.ts` (`pnpm run skills:validate`):

- **Frontmatter & structure:** `SKILL.md` frontmatter `name` must match the directory slug, `description` must be 40–320 characters, and all 4 required section headings must exist. Legacy `image-skills:shared` comments and `references/shared/` directories are rejected.
- **Standalone links:** Relative links inside `skills/` must resolve cleanly and must never escape upward with `../`.
- **Sync freshness:** `skills/*/references/examples/` must match `content/cases/` and `SKILL.md` declarations with no drift or orphaned files.
- **Universal case schema:** Every `content/cases/*.md` must include `title`, `summary`, `skill`, `shotType`, `aspectRatio`, `tags`, `prompt`, `breakdown`, `vetoNotes`, and `media`. The `model` field is disallowed because prompts are universal.
- **Prompt hygiene:** Banned slop tokens (e.g., `masterpiece`, `best quality`, `8k`, `4k`, `hyperrealistic`, `unreal engine`, `octane render`) are rejected across case prompts and generated examples.
- **Declarative validate rules:** Unknown rules in `<!-- image-skills:validate ... -->` fail validation. Skills declaring `no-visible-text` reject case prompts requesting visible text, calligraphy, titles, captions, subtitles, or watermarks (negated clauses such as "zero text or calligraphy" are allowed).
- **Curated example packs:** Each skill declaring example groups requires at least 1 `skillExample` case per declared group (no artificial minimum total quota) with unique positive integer `order`, valid `group` and `useWhen`. Multi-group skills (`>= 2`) require `INDEX.md` with resolved heading anchors; single-group skills must omit `INDEX.md`.
- **Eval benchmark suites:** Every skill requires a matching `evals/suites/<slug>.json` (no orphaned suites) with valid `visualDefects`, unique kebab-case `cases`, supported `category`/`expectedMode`/`check.type` values, and compilable regex checks.

## Before-vs-After Evaluation (`evals/`)

Static validation (`pnpm run skills:validate`) only guards structure and banned rules. To measure whether a skill edit actually **improves** quality, run the two-layer A/B loop against unseen benchmarks in `evals/suites/<slug>.json`:

- **Layer 2 (Prompt-Level A/B):** deterministic prompt checks (substantive prompt, zero slop, clean-frame closure, anti-drift guard, aspect-ratio override, progressive example budget, unnegated bleed/text checks) scored via `pnpm eval:grade`.
- **Layer 3 (End-to-End Visual & Prompt Blind A/B):** randomized `Option A` vs `Option B` review workbench (`blind-review.html`, single standalone HTML file with embedded base64 images, flicker lightbox, veto defect chips, and separate reveal map) exported as `verdict.json` and summarized via `pnpm eval:report`.

```bash
# 1. Snapshot baseline (git ref or "none") + candidate (working tree) and scaffold blind run
pnpm eval:init --skill guofeng-ink-epic --baseline HEAD

# 2. Populate cases/<case-id>/{baseline,candidate}/output.md (+ optional meta.json, image.png or render-<model>.png)
# 3. Run Layer 2 automated prompt grading (prints Baseline vs Candidate pass-rate delta)
pnpm eval:grade --latest

# 4. Generate standalone blind A/B review workbench (works over file://, zero external deps)
pnpm eval:review --latest

# 5. After revealing & downloading verdict.json into evals/runs/<run-id>/, print unified report
pnpm eval:report --latest
```

## Development & Git Hooks (`vite-plus`)

This repository uses **Vite+ (`vp`)** for formatting, linting, and native Git pre-commit hooks (`vp staged` via `pnpm prepare`):

```bash
pnpm install           # Installs deps and enables .vite-hooks/pre-commit via `vp config`
pnpm run check         # Runs Oxfmt format check + Oxlint
pnpm run fmt           # Formats repository files with Oxfmt
pnpm run skills:sync     # Manually syncs content/cases/ -> skills/*/references/examples/
pnpm run skills:validate # Validates skill structure, frontmatter, links, sync freshness, and cases
```

On commit, `vp staged` automatically:

1. Syncs and stages `skills/*/references/examples/` whenever any file under `skills/` or `content/cases/` changes.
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

# Upload a reference image for image-reverse style-transfer sliders
pnpm asset:upload path/to/ref.png --case woodblock-ukiyo-espresso-bar --role reference
```

3. Paste the printed `media:` fields into `content/cases/<case-slug>.md`. The gallery reads `https://cdn.image-skills.litingyes.dev` directly from `config/storage.json` (overridable via `PUBLIC_ASSET_BASE_URL`).

4. Prune orphaned R2 objects after removing or replacing cases (runs **read-only dry-run by default**; deploy the updated site first before deleting live objects):

```bash
# Preview orphaned objects under cases/ without deleting anything
pnpm asset:prune

# Limit the dry-run scan to a single case slug
pnpm asset:prune --case ink-epic-style-transfer

# Delete orphaned objects from R2 via `cf r2 objects bulk-delete`
pnpm asset:prune --execute
```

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
