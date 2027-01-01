---
name: image-skills
description: Borderless monochrome visual prompt gallery and standalone Agent Skills catalog with adaptive light and dark themes.
colors:
  canvas-light: '#fafaf9'
  canvas-dark: '#0c0c0b'
  surface-tonal-light: '#efefeb'
  surface-tonal-dark: '#171715'
  surface-hover-light: '#e5e5df'
  surface-hover-dark: '#22221f'
  surface-elevated-light: '#ffffff'
  surface-elevated-dark: '#141412'
  hairline-light: '#e4e4de'
  hairline-dark: '#262623'
  ink-carbon: '#111110'
  ink-chalk: '#f4f4f1'
  muted-slate: '#5d5d57'
  muted-stone: '#9c9c94'
  subtle-pewter: '#6e6e67'
  subtle-ash: '#85857e'
  status-ok-light: '#1f513b'
  status-ok-dark: '#7cc4a0'
  status-err-light: '#7c3a2d'
  status-err-dark: '#e09383'
typography:
  display:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif'
    fontSize: '2.35rem'
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: '-0.03em'
  page-title:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif'
    fontSize: '3.1rem'
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: '-0.03em'
  section-heading:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.5rem'
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: '-0.02em'
  body:
    fontFamily: 'Figtree, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.9375rem'
    fontWeight: 400
    lineHeight: 1.65
  plate-caption:
    fontFamily: 'Figtree, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.9375rem'
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: '-0.01em'
  code-cli:
    fontFamily: 'JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace'
    fontSize: '0.8125rem'
    fontWeight: 400
    lineHeight: 1.6
  pill-label:
    fontFamily: 'Figtree, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.78125rem'
    fontWeight: 500
    lineHeight: 1.2
rounded:
  plate: '10px'
  frame: '12px'
  card: '16px'
  pill: '9999px'
spacing:
  gutter: '24px'
  section-gap: '28px'
  card-pad: '28px'
  page-x: '44px'
components:
  pill-active:
    backgroundColor: '{colors.ink-carbon}'
    textColor: '{colors.canvas-light}'
    typography: '{typography.pill-label}'
    rounded: '{rounded.pill}'
    padding: '8px 14px'
  pill-idle:
    backgroundColor: '{colors.surface-tonal-light}'
    textColor: '{colors.muted-slate}'
    typography: '{typography.pill-label}'
    rounded: '{rounded.pill}'
    padding: '8px 14px'
  icon-button:
    backgroundColor: '{colors.surface-tonal-light}'
    textColor: '{colors.ink-carbon}'
    rounded: '{rounded.pill}'
    size: '36px'
  copy-button:
    backgroundColor: '{colors.surface-hover-light}'
    textColor: '{colors.ink-carbon}'
    rounded: '{rounded.pill}'
    padding: '6px 12px'
  tonal-card:
    backgroundColor: '{colors.surface-tonal-light}'
    textColor: '{colors.ink-carbon}'
    rounded: '{rounded.card}'
    padding: '28px'
---

# Design System: image-skills

## Overview

**Creative North Star: "Gallery Flow"**

image-skills uses an intentionally quiet, borderless monochrome interface so finished AI renders carry 100% of the chromatic energy on screen. Rather than adopting a dark crimson-and-neon prompt template or enclosing artwork inside heavy bordered cards, the site pairs flat alabaster (`#fafaf9`) and matte obsidian (`#0c0c0b`) grounds with tonal pill controls and asymmetric full-bleed plates.

The system adapts cleanly between light and dark color schemes via `<meta name="color-scheme" content="light dark">`, CSS `light-dark()`, and a two-state header toggle that remembers overrides without pinning against accidental OS transitions. Every control earns its place against real populated data: filter pills expose counts and dynamically omit empty options, secondary refinement rows stay hidden until useful, and utility controls (theme switch and GitHub link) sit quietly as matching circular icon buttons.

**Key Characteristics:**

- Achromatic chrome in both light (`#fafaf9` / `#111110`) and dark (`#0c0c0b` / `#f4f4f1`) modes with zero chromatic primary button hue.
- Borderless, shadowless gallery plates laid out in aspect-ratio-adaptive justified rows (`Gallery Flow`), preserving every image's true intrinsic ratio across `21:9`, `16:9`, `9:16`, square, and editorial formats.
- Self-hosted variable typography (`Bricolage Grotesque`, `Figtree`, `JetBrains Mono`) served from `/fonts/` with `font-size-adjust: from-font`.
- Tonal pill navigation, tonal content panels (`16px` radius), and circular `36px` icon buttons for theme switching and GitHub.
- Zero dead-end filter facets: counts and refinement bars derive strictly from populated cases.

## Colors

Pure achromatic neutrals govern all chrome, reserving hue exclusively for showcase artwork and restrained clipboard status feedback.

### Primary

- **Ink Carbon** (`#111110`) / **Ink Chalk** (`#f4f4f1`): Active navigation pills, active filter chips, primary action buttons, and high-contrast display headings (inverted in dark mode).

### Neutral

- **Canvas Light** (`#fafaf9`) / **Canvas Dark** (`#0c0c0b`): Root page ground, code block interiors inside tonal cards, and modal viewing backdrop base.
- **Surface Tonal Light** (`#efefeb`) / **Surface Tonal Dark** (`#171715`): Idle filter pills, icon buttons, skill cards, prompt containers, and header CLI capsule.
- **Surface Hover Light** (`#e5e5df`) / **Surface Hover Dark** (`#22221f`): Hover fill for tonal pills, icon buttons, and default copy button fill.
- **Surface Elevated Light** (`#ffffff`) / **Surface Elevated Dark** (`#141412`): Native modal dialog shell (`LightboxDialog`).
- **Hairline Light** (`#e4e4de`) / **Hairline Dark** (`#262623`): Single-axis horizontal rules (footer top divider, Markdown `h2`/table rules, secondary filter divider, swatch border).
- **Muted Slate** (`#5d5d57`) / **Muted Stone** (`#9c9c94`): Secondary descriptions, inactive navigation links, breadcrumbs, and filter-pill counts (achieving `>= 5.7:1` against tonal surfaces in both modes).
- **Subtle Pewter** (`#6e6e67`) / **Subtle Ash** (`#85857e`): Minor punctuation separators (`·`).

### Status

- **Status OK Light** (`#1f513b`) / **Status OK Dark** (`#7cc4a0`): Veto audit checkmarks and successful clipboard copy feedback state.
- **Status Error Light** (`#7c3a2d`) / **Status Error Dark** (`#e09383`): Failed clipboard copy feedback state.

### Named Rules

**The Artwork Owns Color Rule.** UI chrome never introduces red, blue, or neon primary hues; active state, hierarchy, and action emphasis are carried strictly by ink/canvas inversion and tonal stepping.

**The Verified Contrast Rule.** Never lower opacity on muted metadata or numeric counts below WCAG AA `4.5:1`; unselected filter counts use full `text-muted` and active counts use `text-ink-inverse/85` against solid ink fills.

## Typography

**Display / Body / Code Fonts:** `Bricolage Grotesque` (variable 500–600), `Figtree` (variable 400–600), and `JetBrains Mono` (variable 400–500), all self-hosted in `web/public/fonts/` as Latin and Latin-ext WOFF2 subsets with `font-display: swap` and `font-size-adjust: from-font`.

### Hierarchy

- **Page Title** (`500`, `clamp(2rem, 4vw, 3.1rem)`, line-height `1.08`, tracking `-0.03em`): Detail headers on `/cases/[id]`, `/skills/[id]`, and `/404`.
- **Display** (`500`, `clamp(1.85rem, 3vw, 2.35rem)`, line-height `1.08`, tracking `-0.03em`, `text-wrap: balance`): Opening gallery thesis beside skill filter pills on `/`.
- **Section Heading** (`500`, `1.25rem–1.5rem`, line-height `1.2`, tracking `-0.02em`): Panel headings inside case dossiers, skills sidebar, and bottom install strip.
- **Plate Caption** (`600`, `0.9375rem`, line-height `1.35`, tracking `-0.01em`): Case title sitting flush beneath each borderless plate.
- **Body** (`400`, `0.9375rem`, line-height `1.65–1.7`, measure capped at `72ch` in `.prose-gallery`): Summaries, notes, and rendered `SKILL.md` documentation.
- **Code / CLI** (`400`, `0.71875rem–0.84375rem`, line-height `1.6`, `tabular-nums`): `npx` install commands, compiled prompts, numeric counters, and breadcrumbs.
- **Pill Label** (`500`, `0.75rem–0.84375rem`, line-height `1.2`): Navigation pills, filter chips, and button labels.

## Layout

Centered fluid shell (`max-w-[1440px]`, horizontal padding `20px` mobile / `32px` tablet / `44px` desktop). On `>= 1024px`, the `64px` sticky floating header uses a 3-column grid (`1fr auto 1fr`) so the center `Gallery` / `Skills` pill nav stays geometrically centered while the wordmark locks left and the utility cluster (CLI copy pill, theme toggle, GitHub icon button) locks right.

On `/`, the gallery stream uses dynamic-programming justified rows (`src/lib/galleryLayout.ts`) so mixed orientations (`21:9`, `16:9`, `9:16`, and future ratios) share clean row heights without cropping or distortion, capping incomplete final rows so lone portraits or panoramas never tower past the viewport. On mobile (`< 640px`), plates stack vertically at their true aspect ratio (capping portrait height on wider phones). Case detail pages (`/cases/[id]`) adapt page geometry to orientation: portrait and square cases (`ratio <= 1.15`) switch to a desktop sticky left-media split layout (media on the left track, header/prompt/2-col dossier/notes on the right), while landscape, panoramic, and mismatched diptych cases use a compact inline header over a full-bleed top stage (`data-wide` aligns `16:9`/`21:9` flush at `1352px`) above the `1.55fr / 1fr` dossier. Skill detail pages (`/skills/[id]`) adapt hero and showcase framing: portrait skills (`1–4` all-portrait plates) open with a split portrait hero (metadata and wrapped CLI install well left, balanced triptych strip right), while landscape, panoramic, and mixed skills lead with a full-width justified showcase strip (`skill-showcase` tier) above the `SKILL.md` prose card and a sticky `On This Page` + `Skill Specs` sidebar (`minmax(0, 1fr) / 280px`).

## Elevation & Depth

Gallery surfaces stay flat and architectural through tonal contrast (`canvas` -> `surface` -> `surface-hover`) rather than borders or drop shadows.

### Elevation Vocabulary

- **Flat Tonal Layering** (no shadow, no border): Gallery plates, tonal dossier cards, skill cards, nav pills, and icon buttons.
- **Sticky Header Blur** (`bg-canvas/90 backdrop-blur-md`): Frosted translucent backdrop keeping scrolled plates visually separated beneath the header without a dividing rule.
- **Modal Dialog Lift** (`box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25)`): Applied exclusively to the top-layer `LightboxDialog` with zero outer border.
- **Overlay Comparison Handle** (`box-shadow: 0 0 12px rgba(0, 0, 0, 0.45)`): High-visibility hairline divider and thumb separating Reference and Replica frames.

**The Single-Elevation Rule.** Declare elevation once per surface: tonal fill for resting UI, shadow only for floating modal/drag overlays, and never combine a 1px outline border with a wide drop shadow.

## Shapes

Generously rounded organic corners counterbalance sharp full-bleed photography and monospaced technical text:

- **Plates** (`10px` radius): Gallery stream artwork frames and sidebar showcase thumbnails.
- **Showcase Stage / Slider** (`12px` radius): Full-width primary media stage and `ComparisonSlider` frame on `/cases/[id]`.
- **Tonal Cards & Dialogs** (`16px` radius): Prompt box, Diff-Revision panel, Skill catalog cards, bottom install strip, and `LightboxDialog`.
- **Inner Code Wells** (`12px` radius): Embedded `bg-canvas` command blocks inside `bg-surface` cards.
- **Controls** (`9999px` pill / circular): Nav tabs, filter chips, copy buttons, `Diff Loop`/`Reference`/`Replica` media badges, and `36px × 36px` header icon buttons.

## Components

### Navigation & Header Utility Cluster

Borderless `64px` floating header keeping top-level chrome minimal and centered on desktop.

- Brand wordmark (`image-skills` in `Bricolage Grotesque` `600`, `19px`).
- Centered pill nav (`Gallery`, `Skills`): active tab uses solid `ink` fill with `ink-inverse` text and `aria-current="page"`; idle tabs use `muted` text with tonal fill on hover.
- Desktop-only CLI capsule (`>= 1024px`) pairing `$ npx skills add litingyes/image-skills` with a `28px` ghost icon-only `CopyButton`.
- Matching circular `36px × 36px` tonal icon buttons (`rounded-full`, `bg-surface`, hover `bg-surface-hover`) for the two-state Light/Dark toggle (Sun/Moon icons swapped via CSS) and GitHub repository link.

### Dynamic Zero-Dead-End Filter Bar

Compact horizontal pill groups derived dynamically inside `GalleryFilter.tsx` strictly from populated case records.

- Primary Skill pills (`All 4`, `guofeng-ink-epic 3`, `image-reverse 1`) sit on the opening headline baseline and render only when `>= 2` populated skills exist.
- Secondary Shot refinement strip renders only when a specific skill is selected and holds `>= 2` distinct populated shots; changing skill resets shot and tag filters automatically.
- Tag refinement renders only tags shared by `>= 2` currently scoped cases, suppressing singleton noise.

### Aspect-Ratio-Adaptive Gallery Plate (`<figure>`)

Zero-chrome showcase unit letting photography speak at its true intrinsic ratio without cropping.

- Full-bleed `<picture>` (AVIF source with responsive WebP `srcSet`/`sizes`, `width`/`height` attributes, `fetchpriority="high"` on first 2 visible items, `loading="lazy"` on subsequent items) clipped cleanly with `overflow-clip` to `10px` radius inside a container matching `media.width / media.height` (or `aspectRatio` fallback).
- Subtle `group-hover:scale-[1.02]` (`500ms ease-out`) inside the rounded frame; optional top-left `Style Compare` translucent dark pill (`bg-black/72 text-white`).
- Flush `<figcaption class="gallery-caption">` powered by `@container plate (inline-size >= 340px)`: stacks title over `JetBrains Mono` skill slug on narrow portrait plates, and aligns inline on wider plates.

### Copy Button (`CopyButton.astro`)

Accessible clipboard trigger powered by Invoker Commands (`command="--copy"`) with click fallback and a top-layer `popover="manual"` live feedback tooltip (`role="status"`).

- `tonal` variant: pill button with `bg-surface-hover`, inverting to `bg-ink text-ink-inverse` on hover.
- `ghost` variant: `28px × 28px` circular icon-only control for compact command capsules.
- `[data-copied]` swaps copy icon to check icon in pure monochrome (`tonal` locks to `bg-ink text-ink-inverse`; `ghost` locks to `bg-surface-hover text-ink`); `[data-failed]` keeps monochrome `bg-surface-hover text-ink` while the tooltip reports failure.
- Tooltip positions automatically via CSS Anchor Positioning (`position-area: block-start` + `flip-block` / span fallbacks) with a JS `getBoundingClientRect()` viewport-clamping fallback where unsupported.

### Reference vs Replica Comparison Slider (`ComparisonSlider.tsx`)

Interactive clip-path wipe comparing `referenceKey` against `outputKey` with keyboard-accessible range input (`0–100`).

- White `2px` vertical divider, circular monochrome drag knob with inline SVG bidirectional arrows, top-corner `Reference` and `Replica` dark translucent pills, and live tabular readout below.

### Native Modal Lightbox (`LightboxDialog.astro`)

Top-layer `<dialog closedby="any">` inspection overlay with light-dismiss fallback for unsupported browsers.

- `shadow-2xl` elevation with no outer border, `<h2>` title paired with tonal `Close` pill, dark `#0c0c0b` viewing stage holding full-resolution artwork, and `overscroll-behavior: contain`.

### Tonal Skill Card (`/skills`)

Concise summary card presenting standalone `SKILL.md` playbooks without dumping raw trigger prose.

- `bg-surface` (`16px` radius, `24px–28px` padding), inverted skill slug pill + properly pluralized case count, 2-line human-readable summary, inner `bg-canvas` install command well with `CopyButton`, and `Read SKILL.md` inline arrow link.

## Do's and Don'ts

### Do:

- **Do** keep all gallery chrome pure monochrome (`#fafaf9`/`#efefeb`/`#111110` light, `#0c0c0b`/`#171715`/`#f4f4f1` dark) so showcase artwork supplies the color.
- **Do** derive every filter group and numeric count dynamically from populated cases, omitting zero-match options and singleton tag walls.
- **Do** self-host `Bricolage Grotesque`, `Figtree`, and `JetBrains Mono` from `/fonts/` with `font-size-adjust: from-font` and `tabular-nums` on mono indices.
- **Do** apply `fetchpriority="high"` only to the first 1–2 visible images and `loading="lazy"` to below-the-fold images without combining them.
- **Do** keep license badges (`CC BY 4.0`) unbroken with `whitespace-nowrap` on narrow viewports and stack narrow-screen CLI install pills so the full command stays legible.

### Don't:

- **Don't** reintroduce red, blue, or neon primary button accents onto platform chrome.
- **Don't** wrap gallery stream plates in visible borders, drop shadows, or nested tinted card boxes.
- **Don't** place eyebrows/kickers above headings, style non-code section headings in uppercase tracked monospace, or substitute Unicode glyphs for inline SVG icons.
- **Don't** lower opacity on muted metadata or numeric pill counts below `4.5:1` contrast.
- **Don't** combine `border` and wide `box-shadow` on the same modal surface, or transition `scrollbar-color`.
