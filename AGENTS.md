# AGENTS.md

Maintainer and coding-agent guide for `image-skills`. For user-facing installation and usage, see [README.md](./README.md).

## Architecture & Single Sources of Truth

- **`shared/`** (`primitives/`, `veto-checklists/`) is the single source of truth for cross-skill rules. Files declared in a skill's `SKILL.md` are synced into `skills/<slug>/references/shared/`.
- **`content/cases/`** is the single source of truth for gallery showcase cases and curated skill examples. Files with a `skillExample` block are compiled into progressive-disclosure `skills/<slug>/references/examples/` (`INDEX.md` + split group files) so each skill works standalone with lean context loading.
- **Never hand-edit generated files** under `skills/*/references/shared/` or `skills/*/references/examples/`. Edit `shared/` or `content/cases/` and run `pnpm run skills:sync` (or let the pre-commit hook sync and stage them).
- **`web/`** is an Astro 7 + Tailwind CSS v4 + Preact islands static gallery deployed to Cloudflare Workers Static Assets, with images hosted on Cloudflare R2 to keep the Git repository lightweight.

## Repository Layout

```text
image-skills/
├── AGENTS.md                      # Maintainer & coding-agent guide
├── config/storage.json            # Cloudflare R2 bucket, accountId, and CDN domain defaults
├── shared/                        # Single source of truth for cross-skill rules
│   ├── primitives/                # camera-framing, dramatic-lighting, composition-depth
│   └── veto-checklists/           # universal-anti-slop
├── skills/                        # 100% self-contained standalone skill packages
│   ├── guofeng-ink-epic/
│   └── image-reverse/
├── content/cases/                 # Single data source for gallery showcase & veto audits
├── evals/triggers.json            # Positive and near-miss negative trigger suites
├── scripts/                       # sync-skills, check-evals, upload-asset, prune-assets
├── web/                           # Astro 7 + Tailwind v4 + Preact gallery (Cloudflare Workers)
├── vite.config.ts                 # Vite+ fmt (Oxfmt), lint (Oxlint), and staged git hooks
└── LICENSE                        # MIT (Code & Skills)
```

## Skill Authoring & Eval Invariants

Every `skills/<slug>/SKILL.md` follows a 4-section contract: **Trigger & Anti-Trigger**, **Input Contract**, **Prompt Compiler**, and **Veto Checklist**.

Skills declare synced sources using HTML comments in `SKILL.md`:

- `<!-- image-skills:shared ... -->` lists paths under `shared/` to copy into `references/shared/`.
- `<!-- image-skills:examples ... -->` lists `<group-slug>: <Group Heading>` entries used to generate `references/examples/INDEX.md` and per-group example files from `content/cases/*.md`.

Key checks enforced by `scripts/check-evals.ts` (`pnpm run skills:eval`):

- **Frontmatter & structure:** `SKILL.md` frontmatter `name` must match the directory slug, `description` must be at least 40 characters, and all 4 required section headings must exist.
- **Standalone links:** Relative links inside `skills/` must resolve cleanly and must never escape upward with `../`.
- **Sync freshness:** `skills/*/references/shared/` and `skills/*/references/examples/` must match `shared/` and `content/cases/` with no drift or orphaned files.
- **Universal case schema:** Every `content/cases/*.md` must include `title`, `summary`, `skill`, `shotType`, `aspectRatio`, `tags`, `prompt`, `breakdown`, `vetoNotes`, and `media`. The `model` field is disallowed because prompts are universal.
- **Prompt hygiene:** Banned slop tokens (e.g., `masterpiece`, `best quality`, `8k`, `4k`, `hyperrealistic`, `unreal engine`, `octane render`) are rejected across prompts and generated examples.
- **Guofeng text guardrail:** `guofeng-ink-epic` prompts must not request visible text, calligraphy, titles, captions, subtitles, or watermarks (negated clauses such as "zero text or calligraphy" are allowed).
- **Trigger coverage:** `evals/triggers.json` must contain at least 5 `should_trigger: true` and 5 `should_trigger: false` queries per skill (each query > 10 characters).
- **Curated example packs:** Each skill declaring example groups requires at least 1 `skillExample` case per declared group (no artificial minimum total quota) with unique positive integer `order`, valid `group` and `useWhen`, and resolved `INDEX.md` anchors.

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
