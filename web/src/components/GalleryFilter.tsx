import { useEffect, useMemo, useState } from 'preact/hooks'
import type { MediaOrientation } from '../lib/assets'
import { computeJustifiedRows, type LayoutTier } from '../lib/galleryLayout'

export type GalleryCaseItem = {
  id: string
  title: string
  summary: string
  skill: string
  shotType: string
  aspectRatio: string
  width?: number
  height?: number
  thumbWidth?: number
  ratio: number
  aspectCss: string
  orientation: MediaOrientation
  tags: string[]
  alt: string
  focalPosition: string
  outputUrl: string | null
  thumbUrl: string | null
  avifUrl: string | null
  hasComparison: boolean
  comparisonBadge?: string | null
  paletteGradient: string
  palettePreview: string[]
}

interface Props {
  cases: GalleryCaseItem[]
}

function formatLabel(value: string): string {
  const spaced = value.replaceAll('-', ' ')
  return spaced.charAt(0).toUpperCase() + spaced.slice(1)
}

export default function GalleryFilter({ cases }: Props) {
  const [selectedSkill, setSelectedSkill] = useState<string>('all')
  const [selectedShot, setSelectedShot] = useState<string>('all')
  const [selectedTag, setSelectedTag] = useState<string>('all')
  const [tier, setTier] = useState<LayoutTier>('desktop')

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)')
    const syncTier = () => setTier(mql.matches ? 'desktop' : 'tablet')
    syncTier()
    mql.addEventListener('change', syncTier)
    return () => mql.removeEventListener('change', syncTier)
  }, [])

  const skillOptions = useMemo(() => {
    const counts = new Map<string, number>()
    for (const item of cases) {
      counts.set(item.skill, (counts.get(item.skill) ?? 0) + 1)
    }
    return [...counts.entries()]
      .filter(([, count]) => count > 0)
      .sort(([a], [b]) => a.localeCompare(b))
  }, [cases])

  const skillScoped = useMemo(() => {
    return selectedSkill === 'all' ? cases : cases.filter((item) => item.skill === selectedSkill)
  }, [cases, selectedSkill])

  const shotOptions = useMemo(() => {
    const counts = new Map<string, number>()
    for (const item of skillScoped) {
      counts.set(item.shotType, (counts.get(item.shotType) ?? 0) + 1)
    }
    return [...counts.entries()]
      .filter(([, count]) => count > 0)
      .sort(([a], [b]) => a.localeCompare(b))
  }, [skillScoped])

  const shotScoped = useMemo(() => {
    return selectedShot === 'all'
      ? skillScoped
      : skillScoped.filter((item) => item.shotType === selectedShot)
  }, [skillScoped, selectedShot])

  const sharedTagOptions = useMemo(() => {
    const counts = new Map<string, number>()
    for (const item of shotScoped) {
      for (const tag of item.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1)
      }
    }
    return [...counts.entries()]
      .filter(([, count]) => count >= 2)
      .sort(([a], [b]) => a.localeCompare(b))
  }, [shotScoped])

  const filtered = useMemo(() => {
    return selectedTag === 'all'
      ? shotScoped
      : shotScoped.filter((item) => item.tags.includes(selectedTag))
  }, [shotScoped, selectedTag])

  const rows = useMemo(() => {
    return computeJustifiedRows(filtered, tier)
  }, [filtered, tier])

  const showSkillBar = skillOptions.length >= 2
  const showShotBar = selectedSkill !== 'all' && shotOptions.length >= 2
  const showTagBar = sharedTagOptions.length >= 2
  const hasSecondaryFilters = selectedShot !== 'all' || selectedTag !== 'all'

  function selectSkill(next: string): void {
    setSelectedSkill(next)
    setSelectedShot('all')
    setSelectedTag('all')
  }

  function selectShot(next: string): void {
    setSelectedShot(next)
    setSelectedTag('all')
  }

  return (
    <section aria-label="Showcase gallery" class="space-y-6">
      <div class="flex flex-col gap-5 pt-2 xl:flex-row xl:items-end xl:justify-between xl:gap-8">
        <h1 class="font-display text-[clamp(1.85rem,3vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink text-balance">
          Universal prompts, proven in full bleed.
        </h1>

        {showSkillBar && (
          <div
            class="filter-pills min-w-0 xl:justify-end"
            role="group"
            aria-label="Filter by skill"
          >
            <button
              type="button"
              aria-pressed={selectedSkill === 'all'}
              onClick={() => selectSkill('all')}
              class={`pill-control cursor-pointer rounded-full px-3.5 py-2 text-[0.78125rem] font-medium transition-colors ${
                selectedSkill === 'all'
                  ? 'bg-ink text-ink-inverse'
                  : 'bg-surface text-muted hover:bg-surface-hover hover:text-ink'
              }`}
            >
              All
              <span
                class={`ml-1.5 font-mono text-[0.6875rem] ${
                  selectedSkill === 'all' ? 'text-ink-inverse/85' : 'text-muted'
                }`}
              >
                {cases.length}
              </span>
            </button>
            {skillOptions.map(([skill, count]) => (
              <button
                key={skill}
                type="button"
                aria-pressed={selectedSkill === skill}
                onClick={() => selectSkill(skill)}
                class={`pill-control cursor-pointer rounded-full px-3.5 py-2 font-mono text-[0.75rem] font-medium transition-colors ${
                  selectedSkill === skill
                    ? 'bg-ink text-ink-inverse'
                    : 'bg-surface text-muted hover:bg-surface-hover hover:text-ink'
                }`}
              >
                {skill}
                <span
                  class={`ml-1.5 text-[0.6875rem] ${
                    selectedSkill === skill ? 'text-ink-inverse/85' : 'text-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {(showShotBar || showTagBar) && (
        <div class="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
          <div class="filter-pills" role="group" aria-label="Refine visible cases">
            {showShotBar && (
              <>
                <button
                  type="button"
                  aria-pressed={selectedShot === 'all'}
                  onClick={() => selectShot('all')}
                  class={`pill-control cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    selectedShot === 'all'
                      ? 'bg-ink text-ink-inverse'
                      : 'bg-surface text-muted hover:bg-surface-hover hover:text-ink'
                  }`}
                >
                  All shots
                  <span
                    class={`ml-1.5 font-mono text-[0.6875rem] ${
                      selectedShot === 'all' ? 'text-ink-inverse/85' : 'text-muted'
                    }`}
                  >
                    {skillScoped.length}
                  </span>
                </button>
                {shotOptions.map(([shot, count]) => (
                  <button
                    key={shot}
                    type="button"
                    aria-pressed={selectedShot === shot}
                    onClick={() => selectShot(shot)}
                    class={`pill-control cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      selectedShot === shot
                        ? 'bg-ink text-ink-inverse'
                        : 'bg-surface text-muted hover:bg-surface-hover hover:text-ink'
                    }`}
                  >
                    {formatLabel(shot)}
                    <span
                      class={`ml-1.5 font-mono text-[0.6875rem] ${
                        selectedShot === shot ? 'text-ink-inverse/85' : 'text-muted'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                ))}
              </>
            )}

            {showTagBar &&
              sharedTagOptions.map(([tag, count]) => (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={selectedTag === tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? 'all' : tag)}
                  class={`pill-control cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    selectedTag === tag
                      ? 'bg-ink text-ink-inverse'
                      : 'bg-surface text-muted hover:bg-surface-hover hover:text-ink'
                  }`}
                >
                  #{tag}
                  <span
                    class={`ml-1.5 font-mono text-[0.6875rem] ${
                      selectedTag === tag ? 'text-ink-inverse/85' : 'text-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              ))}
          </div>

          {hasSecondaryFilters && (
            <button
              type="button"
              onClick={() => {
                setSelectedShot('all')
                setSelectedTag('all')
              }}
              class="cursor-pointer font-mono text-xs text-muted underline decoration-hairline underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
            >
              Reset refinement
            </button>
          )}
        </div>
      )}

      <div class="gallery-stream pt-1">
        {rows.map((row, rowIndex) => {
          const rowOffset = rows
            .slice(0, rowIndex)
            .reduce((sum, prev) => sum + prev.items.length, 0)
          const rowStyle = {
            '--row-ratio': String(row.ratioSum),
            '--row-gaps': String(Math.max(0, row.items.length - 1)),
          } as Record<string, string>

          return (
            <div
              key={row.items.map((item) => item.id).join('-')}
              class="gallery-row"
              data-capped={row.capped ? 'true' : undefined}
              style={rowStyle}
            >
              {row.items.map((item, colIndex) => {
                const flatIndex = rowOffset + colIndex
                const hasResponsiveWebp = Boolean(
                  item.outputUrl &&
                  item.thumbUrl &&
                  item.thumbWidth &&
                  item.width &&
                  item.thumbWidth < item.width,
                )
                const widthPercent = Math.max(15, Math.round((item.ratio / row.ratioSum) * 94))
                const plateStyle = {
                  '--plate-ratio': String(item.ratio),
                } as Record<string, string>

                return (
                  <figure
                    key={item.id}
                    class="group gallery-plate"
                    data-orientation={item.orientation}
                    style={plateStyle}
                  >
                    <a href={`/cases/${item.id}`} class="block rounded-[10px]">
                      <div
                        class="relative w-full overflow-clip rounded-[10px] bg-surface"
                        style={{ aspectRatio: item.aspectCss }}
                      >
                        {item.outputUrl ? (
                          <picture>
                            {item.avifUrl && <source srcSet={item.avifUrl} type="image/avif" />}
                            <img
                              src={item.outputUrl}
                              srcSet={
                                hasResponsiveWebp
                                  ? `${item.thumbUrl} ${item.thumbWidth}w, ${item.outputUrl} ${item.width}w`
                                  : undefined
                              }
                              sizes={
                                hasResponsiveWebp
                                  ? `(max-width: 639px) 92vw, ${widthPercent}vw`
                                  : undefined
                              }
                              alt={item.alt}
                              width={item.width}
                              height={item.height}
                              fetchpriority={flatIndex < 2 ? 'high' : undefined}
                              loading={flatIndex < 2 ? undefined : 'lazy'}
                              class="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                              style={{ objectPosition: item.focalPosition }}
                            />
                          </picture>
                        ) : (
                          <div
                            class="flex h-full w-full flex-col justify-between p-5"
                            style={{ backgroundImage: item.paletteGradient }}
                          >
                            <div class="flex items-center justify-between gap-2">
                              <span class="rounded-full bg-black/65 px-2.5 py-1 font-mono text-[0.6875rem] text-white">
                                {item.aspectRatio}
                              </span>
                              <span class="rounded-full bg-black/65 px-2.5 py-1 font-mono text-[0.6875rem] text-white">
                                Pending upload
                              </span>
                            </div>
                            <div class="flex items-center gap-1.5" aria-label="Case color palette">
                              {item.palettePreview.map((hex) => (
                                <span
                                  key={hex}
                                  class="h-4 w-4 rounded-full border border-white/25"
                                  style={{ backgroundColor: hex }}
                                  title={hex}
                                />
                              ))}
                            </div>
                          </div>
                        )}

                        {item.comparisonBadge && (
                          <span class="pointer-events-none absolute top-3 left-3 rounded-full bg-black/72 px-2.5 py-1 text-[0.6875rem] font-medium text-white backdrop-blur-xs">
                            {item.comparisonBadge}
                          </span>
                        )}
                      </div>

                      <figcaption class="gallery-caption">
                        <span class="font-sans text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink transition-opacity group-hover:opacity-70">
                          {item.title}
                        </span>
                        <span class="shrink-0 font-mono text-xs text-muted">{item.skill}</span>
                      </figcaption>
                    </a>
                  </figure>
                )
              })}
            </div>
          )
        })}
      </div>
    </section>
  )
}
