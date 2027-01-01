import { useState } from 'preact/hooks'

interface Props {
  referenceUrl: string
  referenceAvifUrl?: string | null
  referenceAlt: string
  referenceAspectCss?: string
  referenceRatio?: number
  referenceWidth?: number
  referenceHeight?: number
  referenceAspectLabel?: string
  outputUrl: string
  outputAvifUrl?: string | null
  outputAlt: string
  aspectCss: string
  ratio: number
  width?: number
  height?: number
  outputAspectLabel?: string
  referenceLabel?: string
  outputLabel?: string
}

export default function ComparisonSlider({
  referenceUrl,
  referenceAvifUrl,
  referenceAlt,
  referenceAspectCss,
  referenceRatio,
  referenceWidth,
  referenceHeight,
  referenceAspectLabel,
  outputUrl,
  outputAvifUrl,
  outputAlt,
  aspectCss,
  ratio,
  width,
  height,
  outputAspectLabel,
  referenceLabel = 'Style Ref',
  outputLabel = 'Transfer',
}: Props) {
  const [split, setSplit] = useState(50)
  const effectiveRefRatio = referenceRatio ?? ratio
  const hasRatioMismatch =
    Math.abs(effectiveRefRatio - ratio) / Math.max(effectiveRefRatio, ratio) > 0.05

  if (hasRatioMismatch) {
    const diptychStyle = {
      '--diptych-ratio': String(effectiveRefRatio + ratio),
    } as Record<string, string>
    const refPaneStyle = {
      '--pane-ratio': String(effectiveRefRatio),
    } as Record<string, string>
    const outPaneStyle = {
      '--pane-ratio': String(ratio),
    } as Record<string, string>

    return (
      <div class="space-y-3">
        <div class="comparison-diptych" style={diptychStyle}>
          <div
            class="comparison-pane relative overflow-clip rounded-[12px] bg-surface"
            style={{ ...refPaneStyle, aspectRatio: referenceAspectCss ?? aspectCss }}
          >
            <picture>
              {referenceAvifUrl && <source srcSet={referenceAvifUrl} type="image/avif" />}
              <img
                src={referenceUrl}
                alt={referenceAlt}
                fetchpriority="high"
                width={referenceWidth ?? width}
                height={referenceHeight ?? height}
                class="block h-full w-full object-cover"
                draggable={false}
              />
            </picture>
            <span class="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-black/72 px-3 py-1 text-[0.6875rem] font-medium text-white backdrop-blur-xs">
              {referenceLabel}
            </span>
          </div>

          <div
            class="comparison-pane relative overflow-clip rounded-[12px] bg-surface"
            style={{ ...outPaneStyle, aspectRatio: aspectCss }}
          >
            <picture>
              {outputAvifUrl && <source srcSet={outputAvifUrl} type="image/avif" />}
              <img
                src={outputUrl}
                alt={outputAlt}
                fetchpriority="high"
                width={width}
                height={height}
                class="block h-full w-full object-cover"
                draggable={false}
              />
            </picture>
            <span class="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-black/72 px-3 py-1 text-[0.6875rem] font-medium text-white backdrop-blur-xs">
              {outputLabel}
            </span>
          </div>
        </div>

        <p class="font-mono text-xs text-muted">
          Side-by-side preserves native aspect ratios · {referenceLabel}
          {referenceAspectLabel ? ` (${referenceAspectLabel})` : ''} vs {outputLabel}
          {outputAspectLabel ? ` (${outputAspectLabel})` : ''}
        </p>
      </div>
    )
  }

  const stageStyle = {
    '--stage-ratio': String(ratio),
  } as Record<string, string>

  return (
    <div
      class="case-stage space-y-3"
      data-wide={ratio >= 1.6 ? 'true' : undefined}
      style={stageStyle}
    >
      <div
        class="relative w-full select-none overflow-clip rounded-[12px] bg-surface"
        style={{ aspectRatio: aspectCss }}
      >
        <picture>
          {outputAvifUrl && <source srcSet={outputAvifUrl} type="image/avif" />}
          <img
            src={outputUrl}
            alt={outputAlt}
            fetchpriority="high"
            width={width}
            height={height}
            class="absolute inset-0 block h-full w-full object-cover"
            draggable={false}
          />
        </picture>

        <div
          class="pointer-events-none absolute inset-0 overflow-clip"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <picture>
            {referenceAvifUrl && <source srcSet={referenceAvifUrl} type="image/avif" />}
            <img
              src={referenceUrl}
              alt={referenceAlt}
              fetchpriority="high"
              width={referenceWidth ?? width}
              height={referenceHeight ?? height}
              class="block h-full w-full object-cover"
              draggable={false}
            />
          </picture>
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
