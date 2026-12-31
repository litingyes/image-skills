import { useMemo, useState } from 'preact/hooks'

export type GalleryCaseItem = {
  id: string
  title: string
  summary: string
  skill: string
  shotType: string
  aspectRatio: string
  tags: string[]
  alt: string
  outputUrl: string | null
  thumbUrl: string | null
  avifUrl: string | null
  hasComparison: boolean
  paletteGradient: string
  palettePreview: string[]
}

interface Props {
  cases: GalleryCaseItem[]
  skills: string[]
  shotTypes: string[]
  tags: string[]
}

function formatLabel(value: string): string {
  return value.replaceAll('-', ' ')
}

function ratioStyle(aspectRatio: string): string {
  const parts = aspectRatio.split(':').map((n) => Number(n.trim()))
  if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) {
    return `${parts[0]} / ${parts[1]}`
  }
  return '16 / 9'
}

export default function GalleryFilter({ cases, skills, shotTypes, tags }: Props) {
  const [selectedSkill, setSelectedSkill] = useState<string>('all')
  const [selectedShot, setSelectedShot] = useState<string>('all')
  const [selectedTag, setSelectedTag] = useState<string>('all')

  const filtered = useMemo(() => {
    return cases.filter((item) => {
      if (selectedSkill !== 'all' && item.skill !== selectedSkill) return false
      if (selectedShot !== 'all' && item.shotType !== selectedShot) return false
      if (selectedTag !== 'all' && !item.tags.includes(selectedTag)) return false
      return true
    })
  }, [cases, selectedSkill, selectedShot, selectedTag])

  const hasFilters = selectedSkill !== 'all' || selectedShot !== 'all' || selectedTag !== 'all'

  return (
    <section aria-label="Curated prompt gallery" class="space-y-8">
      <div class="rounded-xl border border-line bg-surface/80 p-5">
        <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div class="space-y-4">
            <div class="flex flex-wrap items-center gap-2">
              <span class="mr-2 font-mono text-xs uppercase tracking-widest text-ash">Skill</span>
              <button
                type="button"
                onClick={() => setSelectedSkill('all')}
                class={`cursor-pointer rounded-full border px-3 py-1 text-xs transition ${
                  selectedSkill === 'all'
                    ? 'border-crimson bg-crimson/20 text-ink'
                    : 'border-line text-ash hover:border-bronze/60 hover:text-ink'
                }`}
              >
                All skills
              </button>
              {skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => setSelectedSkill(skill)}
                  class={`cursor-pointer rounded-full border px-3 py-1 font-mono text-xs transition ${
                    selectedSkill === skill
                      ? 'border-crimson bg-crimson/20 text-ink'
                      : 'border-line text-ash hover:border-bronze/60 hover:text-ink'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <span class="mr-2 font-mono text-xs uppercase tracking-widest text-ash">Shot</span>
              <button
                type="button"
                onClick={() => setSelectedShot('all')}
                class={`cursor-pointer rounded-full border px-3 py-1 text-xs transition ${
                  selectedShot === 'all'
                    ? 'border-bronze bg-bronze/15 text-ink'
                    : 'border-line text-ash hover:border-bronze/60 hover:text-ink'
                }`}
              >
                All shots
              </button>
              {shotTypes.map((shot) => (
                <button
                  key={shot}
                  type="button"
                  onClick={() => setSelectedShot(shot)}
                  class={`cursor-pointer rounded-full border px-3 py-1 text-xs capitalize transition ${
                    selectedShot === shot
                      ? 'border-bronze bg-bronze/15 text-ink'
                      : 'border-line text-ash hover:border-bronze/60 hover:text-ink'
                  }`}
                >
                  {formatLabel(shot)}
                </button>
              ))}
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <span class="mr-2 font-mono text-xs uppercase tracking-widest text-ash">Tag</span>
              <button
                type="button"
                onClick={() => setSelectedTag('all')}
                class={`cursor-pointer rounded-full border px-2.5 py-1 text-xs transition ${
                  selectedTag === 'all'
                    ? 'border-ink/40 bg-surface-elevated text-ink'
                    : 'border-line text-ash hover:border-bronze/60 hover:text-ink'
                }`}
              >
                All tags
              </button>
              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  class={`cursor-pointer rounded-full border px-2.5 py-1 text-xs transition ${
                    selectedTag === tag
                      ? 'border-ink/40 bg-surface-elevated text-ink'
                      : 'border-line text-ash hover:border-bronze/60 hover:text-ink'
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>

          <div class="flex items-center gap-4 border-t border-line pt-4 lg:border-t-0 lg:pt-0">
            <span class="font-mono text-xs text-ash">
              {filtered.length} / {cases.length} cases
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSelectedSkill('all')
                  setSelectedShot('all')
                  setSelectedTag('all')
                }}
                class="cursor-pointer rounded border border-line px-2.5 py-1 text-xs text-bronze transition hover:border-bronze hover:text-ink"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div class="rounded-xl border border-dashed border-line bg-surface/50 px-6 py-16 text-center">
          <p class="font-display text-xl text-ink">No gallery cases match those filters.</p>
          <p class="mt-2 text-sm text-ash">Try resetting the skill, shot type, or tag filter.</p>
        </div>
      ) : (
        <div class="grid gap-6 md:grid-cols-2">
          {filtered.map((item, index) => (
            <article
              key={item.id}
              class="group overflow-hidden rounded-xl border border-line bg-surface transition hover:border-bronze/50"
            >
              <a href={`/cases/${item.id}`} class="block">
                <div
                  class="relative w-full overflow-hidden border-b border-line bg-canvas"
                  style={{ aspectRatio: ratioStyle(item.aspectRatio) }}
                >
                  {item.outputUrl ? (
                    <picture>
                      {item.avifUrl && <source srcset={item.avifUrl} type="image/avif" />}
                      <img
                        src={item.thumbUrl || item.outputUrl}
                        alt={item.alt}
                        fetchpriority={index === 0 ? 'high' : undefined}
                        loading={index === 0 ? undefined : 'lazy'}
                        class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                      />
                    </picture>
                  ) : (
                    <div
                      class="flex h-full w-full flex-col justify-between p-5"
                      style={{ backgroundImage: item.paletteGradient }}
                    >
                      <div class="flex items-center justify-between gap-2">
                        <span class="rounded border border-ink/20 bg-canvas/55 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink/90 backdrop-blur-sm">
                          {item.aspectRatio}
                        </span>
                        <span class="rounded border border-bronze/40 bg-canvas/60 px-2.5 py-0.5 font-mono text-[11px] text-bronze backdrop-blur-sm">
                          Awaiting R2 upload
                        </span>
                      </div>
                      <div class="flex items-end justify-between gap-4">
                        <div class="flex items-center gap-1.5" aria-label="Case color palette">
                          {item.palettePreview.map((hex) => (
                            <span
                              key={hex}
                              class="h-4 w-4 rounded-sm border border-white/20 shadow-sm"
                              style={{ backgroundColor: hex }}
                              title={hex}
                            />
                          ))}
                        </div>
                        <span class="font-mono text-[11px] text-ink/75">
                          cases/{item.id}/output.webp
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div class="space-y-3 p-5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="font-mono text-xs text-crimson">{item.skill}</span>
                    <div class="flex items-center gap-2">
                      {item.hasComparison && (
                        <span class="rounded bg-bronze/15 px-2 py-0.5 font-mono text-[11px] text-bronze">
                          Diff loop
                        </span>
                      )}
                      <span class="text-xs capitalize text-ash">{formatLabel(item.shotType)}</span>
                    </div>
                  </div>

                  <h2 class="font-display text-2xl font-semibold text-ink transition group-hover:text-bronze">
                    {item.title}
                  </h2>

                  <p class="line-clamp-2 text-sm leading-relaxed text-ash">{item.summary}</p>

                  <div class="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        class="rounded border border-line/90 bg-canvas/60 px-2 py-0.5 text-[11px] text-ash"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
