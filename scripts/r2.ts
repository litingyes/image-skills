import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import cloudflareConfig from '../web/cloudflare.config.ts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export const ROOT_DIR = path.resolve(__dirname, '..')

export const R2 = {
  accountId: cloudflareConfig.accountId,
  bucket: 'image-skills',
  keyPrefix: 'cases',
  publicBaseUrl: 'https://cdn.image-skills.litingyes.dev',
} as const

export function resolveCfBin(): string {
  const localBin = path.join(ROOT_DIR, 'node_modules', '.bin', 'cf')
  return existsSync(localBin) ? localBin : 'cf'
}

export function buildCfEnv(): NodeJS.ProcessEnv {
  return {
    ...process.env,
    CLOUDFLARE_ACCOUNT_ID: R2.accountId,
  }
}
