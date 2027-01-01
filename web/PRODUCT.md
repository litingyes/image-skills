# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

AI visual creators, art directors, illustrators, and technical builders using coding/AI agents to generate consistent imagery. They visit `image-skills.litingyes.dev` to inspect finished visual benchmarks, study compiled natural-language prompts and side-by-side style-transfer comparisons, copy prompts directly, and install standalone `SKILL.md` playbooks via CLI.

## Product Purpose

Deliver an **experience-first visual prompt gallery** paired with zero-dependency Agent Skills documentation. The opening viewport leads with real full-bleed showcase renders and style-transfer proof so visitors judge visual craft immediately, then copy prompts or install the matching skill with one click.

## Positioning

Self-contained, single-purpose `SKILL.md` playbooks that compile clean, universal English natural-language prompts — zero model-specific syntax dialects, zero tag soup, and zero empty buzzwords — backed by curated showcase benchmarks, structured prompt breakdowns, and veto audit checks.

## Operating Context

Static gallery and documentation site at `https://image-skills.litingyes.dev`, built with Astro 7, Tailwind CSS v4, and Preact islands, deployed to Cloudflare Workers Static Assets. Showcase artwork (2000px WebP/AVIF + 800px thumbnails) is hosted on Cloudflare R2 (`https://cdn.image-skills.litingyes.dev`), with stale assets audited and pruned via `pnpm asset:prune`. Standalone skills live in `skills/<slug>/SKILL.md` with shared rules and curated examples synced via Vite+ hooks; gallery cases live in `content/cases/*.md`.

## Capabilities and Constraints

- **Multi-genre, style-neutral platform:** Currently ships 2 sharply focused skills (`guofeng-ink-epic`, `image-reverse`) and 8 non-redundant curated showcase cases (5 `guofeng-ink-epic` + 3 `image-reverse` `style-only` benchmarks, all with real R2-hosted imagery), expanding on demand without artificial quotas.
- **Preserved routes and core functionality:**
  - `/` — Experience-first showcase gallery, dynamic faceted filtering, and quick `npx skills add litingyes/image-skills` install entry.
  - `/cases/[id]` — Full-frame case showcase, native `<dialog>` lightbox inspection, interactive `Style Ref` vs `Transfer` comparison slider (when `referenceKey` is present), one-click copy for universal compiled prompt and skill install command, Prompt Breakdown, Veto Audit Checks, and Markdown notes.
  - `/skills` — Standalone Agent Skills catalog with per-skill case counts and install commands.
  - `/skills/[id]` — Full rendered `SKILL.md` playbook, GitHub references link, install command, and linked gallery cases.
  - `/404` — Clean recovery route.
- **Copy & language:** Keep all UI copy and universal prompts in English, while tightening and streamlining verbose explanatory text into crisp, high-signal copy.
- **Binding user redesign constraints:**
  - Do not use red as the platform primary color.
  - Never display filter types or options that have zero matching cases (dynamically hide empty/zero-count options across facets).
  - Replace generic system fallback fonts with well-matched, purposeful web typography.
- **Technical verification:** Must pass `pnpm run build` (Astro static build) and `pnpm run check` (Vite+ Oxfmt & Oxlint).

## Brand Commitments

- Brand name: `image-skills` (`image-skills.litingyes.dev`, GitHub `litingyes/image-skills`).
- Licensing disclosure preserved in footer: Code & Skills (`skills/`, `web/`) under MIT; Prompts & Gallery Media under CC BY 4.0.
- Platform identity must stay multi-genre neutral so future styles sit comfortably alongside existing ink-epic and style-transfer benchmarks.

## Evidence on Hand

- Eight ready showcase cases in `content/cases/` (auto-synced to `skills/*/references/examples/` via `scripts/sync-skills.ts`) with live R2-hosted imagery at `https://cdn.image-skills.litingyes.dev`:
  - **`guofeng-ink-epic` (5 cases, sole `21:9` default prompt target; currently hosted `16:9` renders queued for later `21:9` re-render):** `crimson-vanguard-closeup`, `blind-blade-monsoon-inn`, `sand-table-strategist`, `bamboo-bridge-duel`, and `frontier-canyon-archer`.
  - **`image-reverse` (3 `style-only` comparison-slider cases, all `16:9`):** `woodblock-ukiyo-espresso-bar`, `gouache-storybook-orbital-greenhouse`, and `ink-epic-style-transfer` (`Style Ref`: `frontier-canyon-archer`, `Transfer`: modern twilight harbor cyclist).
- Two self-contained skill definitions: `skills/guofeng-ink-epic/SKILL.md` and `skills/image-reverse/SKILL.md`.
- No user testimonials, star metrics, pricing, or external press quotes exist — do not fabricate any.

## Product Principles

- **Artwork leads before explanation:** Real full-bleed renders and before/after style transfers prove quality immediately in the first viewport.
- **Zero dead-end controls:** Every visible filter, link, and control maps to real populated data.
- **Reproducible craft exposed clearly:** Universal prompts, breakdowns, and veto checks are scannable and copyable in one click.
- **Style-neutral framing:** Platform chrome elevates diverse visual genres without imposing one skill's aesthetic onto the whole site.

## Accessibility & Inclusion

Keyboard-operable filtering, comparison slider, clipboard copy feedback (`role="status"` live region), and native `<dialog>` lightbox with light-dismiss fallback; WCAG AA contrast and `prefers-reduced-motion` support.
