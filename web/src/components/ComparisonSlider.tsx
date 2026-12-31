import { useState } from 'preact/hooks'

interface Props {
  referenceUrl: string
  referenceAlt: string
  outputUrl: string
  outputAlt: string
  aspectRatio: string
}

function ratioStyle(aspectRatio: string): string {
  const parts = aspectRatio.split(':').map((n) => Number(n.trim()))
  if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) {
    return `${parts[0]} / ${parts[1]}`
  }
  return '16 / 9'
}

export default function ComparisonSlider({
  referenceUrl,
  referenceAlt,
  outputUrl,
  outputAlt,
  aspectRatio,
}: Props) {
  const [split, setSplit] = useState(50)

  return (
    <div class="space-y-3">
      <div
        class="relative w-full select-none overflow-hidden rounded-xl border border-line bg-canvas"
        style={{ aspectRatio: ratioStyle(aspectRatio) }}
      >
        <img
          src={outputUrl}
          alt={outputAlt}
          class="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />

        <div
          class="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <img
            src={referenceUrl}
            alt={referenceAlt}
            class="h-full w-full object-cover"
            draggable={false}
          />
        </div>

        <div
          class="pointer-events-none absolute inset-y-0 w-0.5 bg-ink shadow-[0_0_12px_rgba(0,0,0,0.8)]"
          style={{ left: `${split}%` }}
          aria-hidden="true"
        >
          <span class="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink/70 bg-canvas/90 font-mono text-xs text-ink shadow-md">
            &harr;
          </span>
        </div>

        <span class="pointer-events-none absolute top-3 left-3 rounded border border-ink/20 bg-canvas/75 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink backdrop-blur-sm">
          Reference
        </span>
        <span class="pointer-events-none absolute top-3 right-3 rounded border border-bronze/40 bg-canvas/75 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-bronze backdrop-blur-sm">
          Replica
        </span>

        <input
          type="range"
          min={0}
          max={100}
          value={split}
          aria-label="Compare reference image and generated replica"
          onInput={(event) => setSplit(Number((event.target as HTMLInputElement).value))}
          class="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <p class="font-mono text-xs text-ash">
        Drag across the frame or use arrow keys to compare reference vs replica ({split}% /{' '}
        {100 - split}%).
      </p>
    </div>
  )
}
