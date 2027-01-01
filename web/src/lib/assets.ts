export const ASSET_BASE_URL = 'https://cdn.image-skills.litingyes.dev'

export function resolveMediaUrl(key?: string): string | null {
  if (!key) return null
  const normalizedKey = key.replace(/^\/+/, '')
  return `${ASSET_BASE_URL}/${normalizedKey}`
}

export function deriveThumbKey(key?: string): string | undefined {
  if (!key) return undefined
  return key.replace(/\.webp$/i, '-thumb.webp')
}

export function deriveAvifKey(key?: string): string | undefined {
  if (!key) return undefined
  return key.replace(/\.webp$/i, '.avif')
}

export type MediaDimensions = {
  width?: number
  height?: number
  aspectRatio: string
}

export type MediaOrientation = 'portrait' | 'square' | 'landscape'

export function parseAspectRatio(ratio: string): [number, number] {
  const parts = ratio.split(/[:/]/).map((n) => Number(n.trim()))
  if (
    parts.length === 2 &&
    Number.isFinite(parts[0]) &&
    Number.isFinite(parts[1]) &&
    parts[0] > 0 &&
    parts[1] > 0
  ) {
    return [parts[0], parts[1]]
  }
  return [16, 9]
}

export function resolveAspectRatio(media: MediaDimensions): {
  ratio: number
  css: string
  orientation: MediaOrientation
} {
  const hasDimensions =
    typeof media.width === 'number' &&
    typeof media.height === 'number' &&
    Number.isFinite(media.width) &&
    Number.isFinite(media.height) &&
    media.width > 0 &&
    media.height > 0

  const [w, h] = hasDimensions
    ? [media.width as number, media.height as number]
    : parseAspectRatio(media.aspectRatio)
  const ratio = w / h
  const orientation: MediaOrientation =
    ratio < 0.95 ? 'portrait' : ratio > 1.05 ? 'landscape' : 'square'

  return {
    ratio,
    css: `${w} / ${h}`,
    orientation,
  }
}

export function deriveThumbWidth(width?: number, height?: number): number | undefined {
  if (
    typeof width !== 'number' ||
    typeof height !== 'number' ||
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    return undefined
  }
  return Math.round(width * Math.min(1, 800 / Math.max(width, height)))
}

export function aspectRatioToCss(ratio: string): string {
  const [w, h] = parseAspectRatio(ratio)
  return `${w} / ${h}`
}

export function buildPaletteGradient(palette?: string[]): string {
  const stops =
    palette && palette.length >= 2 ? palette : ['#171715', '#2a2a27', '#5d5d57', '#9c9c94']
  return `radial-gradient(circle at 80% 28%, ${stops[stops.length - 1]}3d 0%, transparent 48%), linear-gradient(135deg, ${stops[0]} 0%, ${stops[1]} 55%, ${stops[Math.min(2, stops.length - 1)]}66 100%)`
}
