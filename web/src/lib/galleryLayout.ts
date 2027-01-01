export type LayoutTier = 'desktop' | 'tablet' | 'skill-showcase'

export interface JustifiedRow<T extends { ratio: number }> {
  items: T[]
  ratioSum: number
  capped: boolean
}

type TierConfig = {
  refW: number
  gap: number
  targetH: number
  minH: number
  maxH: number
  maxItemsPerRow: number
  minItemW: number
}

const TIER_CONFIGS: Record<LayoutTier, TierConfig> = {
  desktop: {
    refW: 1352,
    gap: 24,
    targetH: 400,
    minH: 250,
    maxH: 585,
    maxItemsPerRow: 4,
    minItemW: 220,
  },
  tablet: {
    refW: 704,
    gap: 20,
    targetH: 320,
    minH: 190,
    maxH: 620,
    maxItemsPerRow: 3,
    minItemW: 190,
  },
  'skill-showcase': {
    refW: 1352,
    gap: 20,
    targetH: 255,
    minH: 175,
    maxH: 480,
    maxItemsPerRow: 4,
    minItemW: 200,
  },
}

export function computeJustifiedRows<T extends { ratio: number }>(
  items: readonly T[],
  tier: LayoutTier,
): JustifiedRow<T>[] {
  const n = items.length
  if (n === 0) return []

  const { refW, gap, targetH, minH, maxH, maxItemsPerRow, minItemW } = TIER_CONFIGS[tier]
  const dp = Array<number>(n + 1).fill(Infinity)
  const next = Array<number>(n).fill(n)
  dp[n] = 0

  for (let i = n - 1; i >= 0; i -= 1) {
    let ratioSum = 0
    for (let j = i; j < n; j += 1) {
      const count = j - i + 1
      if (count > maxItemsPerRow) break
      ratioSum += items[j].ratio
      const availW = refW - (count - 1) * gap
      const rawH = availW / ratioSum
      const isLast = j === n - 1

      let minW = Infinity
      for (let k = i; k <= j; k += 1) {
        minW = Math.min(minW, rawH * items[k].ratio)
      }
      if (count > 1 && minW < minItemW) continue

      let cost: number
      if (isLast && rawH > maxH) {
        const cappedH = Math.min(rawH, maxH)
        const usedW = ratioSum * cappedH + (count - 1) * gap
        const emptiness = Math.max(0, 1 - usedW / refW)
        cost = emptiness * emptiness * 3.0 + Math.pow(Math.log(cappedH / targetH), 2) * 1.2
      } else {
        const heightErr = Math.log(rawH / targetH)
        cost = heightErr * heightErr * 6
        if (rawH > maxH) cost += Math.pow((rawH - maxH) / 50, 2) * 25
        if (rawH < minH) cost += Math.pow((minH - rawH) / 50, 2) * 25
      }

      if (cost + dp[j + 1] < dp[i]) {
        dp[i] = cost + dp[j + 1]
        next[i] = j + 1
      }
      if (rawH < minH * 0.65 && count >= 2) break
    }
  }

  const rows: JustifiedRow<T>[] = []
  for (let i = 0; i < n; i = next[i]) {
    const slice = items.slice(i, next[i])
    const ratioSum = slice.reduce((sum, item) => sum + item.ratio, 0)
    const availW = refW - (slice.length - 1) * gap
    const rawH = availW / ratioSum
    rows.push({
      items: slice,
      ratioSum,
      capped: rawH > maxH,
    })
  }

  return rows
}
