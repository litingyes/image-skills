import { useState } from 'preact/hooks'

interface Props {
  referenceUrl: string
  referenceAlt: string
  outputUrl: string
  outputAlt: string
  aspectRatio: string
  referenceLabel?: string
  outputLabel?: string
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
  referenceLabel = 'Style Ref',
  outputLabel = 'Transfer',
}: Props) {
  const [split, setSplit] = useState(50)

  return (
    <div class="space-y-3">
      <div
        class="relative w-full select-none overflow-hidden rounded-[12px] bg-surface"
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
          class="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
          style={{ left: `${split}%` }}
          aria-hidden="true"
        >
          <span class="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-ink-inverse shadow-md">
            <svg
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m9 7-5 5 5 5"></path>
              <path d="m15 7 5 5-5 5"></path>
            </svg>
          </span>
        </div>

        <span class="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-black/72 px-3 py-1 text-[0.6875rem] font-medium text-white backdrop-blur-xs">
          {referenceLabel}
        </span>
        <span class="pointer-events-none absolute top-3.5 right-3.5 rounded-full bg-black/72 px-3 py-1 text-[0.6875rem] font-medium text-white backdrop-blur-xs">
          {outputLabel}
        </span>

        <input
          type="range"
          min={0}
          max={100}
          value={split}
          aria-label={`Compare ${referenceLabel} and ${outputLabel}`}
          onInput={(event) => setSplit(Number((event.target as HTMLInputElement).value))}
          class="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <p class="font-mono text-xs text-muted">
        Drag or use arrow keys to compare · {split}% {referenceLabel.toLowerCase()} / {100 - split}%{' '}
        {outputLabel.toLowerCase()}
      </p>
    </div>
  )
}
