import storageConfig from '../../../config/storage.json'

const rawBaseUrl =
  (import.meta.env.PUBLIC_ASSET_BASE_URL as string | undefined) || storageConfig.publicBaseUrl || ''

export const ASSET_BASE_URL = rawBaseUrl.replace(/\/+$/, '')

export const STORAGE_META = {
  bucket: storageConfig.bucket,
  keyPrefix: storageConfig.keyPrefix,
}

export function resolveMediaUrl(key?: string): string | null {
  if (!key || !ASSET_BASE_URL) return null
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

export function aspectRatioToCss(ratio: string): string {
  const parts = ratio.split(':').map((n) => Number(n.trim()))
  if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) {
    return `${parts[0]} / ${parts[1]}`
  }
  return '16 / 9'
}

export function buildPaletteGradient(palette?: string[]): string {
  const stops =
    palette && palette.length >= 2 ? palette : ['#171715', '#2a2a27', '#5d5d57', '#9c9c94']
  return `radial-gradient(circle at 80% 28%, ${stops[stops.length - 1]}3d 0%, transparent 48%), linear-gradient(135deg, ${stops[0]} 0%, ${stops[1]} 55%, ${stops[Math.min(2, stops.length - 1)]}66 100%)`
}
