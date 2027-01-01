import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse as parseYaml } from 'yaml'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const STORAGE_CONFIG_PATH = path.join(ROOT_DIR, 'config', 'storage.json')
const CONTENT_CASES_DIR = path.join(ROOT_DIR, 'content', 'cases')

type StorageConfig = {
  accountId: string
  bucket: string
  keyPrefix: string
  publicBaseUrl: string
}

type RemoteObject = {
  key: string
  size?: number
  last_modified?: string
}

const BULK_DELETE_BATCH_SIZE = 1000
const LIST_PAGE_SIZE = 1000

function loadLocalEnv(): void {
  const envPath = path.join(ROOT_DIR, '.env')
  try {
    process.loadEnvFile(envPath)
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code
    if (code !== 'ENOENT') throw err
  }
}

function resolveCfBin(): string {
  const localBin = path.join(ROOT_DIR, 'node_modules', '.bin', 'cf')
  return existsSync(localBin) ? localBin : 'cf'
}

function printUsage(): void {
  console.log(
    [
      'Usage: pnpm asset:prune [--case <slug>] [--dry-run] [--execute]',
      '',
      'Lists R2 objects under config/storage.json keyPrefix (default "cases/") that are no longer',
      'referenced by any case frontmatter under content/cases/. Runs in read-only dry-run mode by',
      'default so live CDN assets are never deleted until explicitly confirmed.',
      '',
      'Options:',
      '  --case <slug>  Limit scan and pruning to cases/<slug>/',
      '  --dry-run      Report orphaned objects without deleting (default)',
      '  --execute      Delete orphaned objects from R2 via cf bulk-delete (alias: --yes)',
      '  --help, -h     Show this help message',
    ].join('\n'),
  )
}

function parseArgs(argv: string[]): {
  caseSlug: string | null
  execute: boolean
} | null {
  let caseSlug: string | null = null
  let execute = false

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === '--help' || arg === '-h') return null
    if (arg === '--dry-run') {
      continue
    }
    if (arg === '--execute' || arg === '--yes') {
      execute = true
      continue
    }
    if (arg === '--case') {
      const value = argv[i + 1] ?? ''
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
        throw new Error(`Invalid --case slug "${value}". Use lowercase kebab-case.`)
      }
      caseSlug = value
      i += 1
      continue
    }
    throw new Error(`Unexpected argument: ${arg}`)
  }

  return { caseSlug, execute }
}

function addVariantKeys(target: Set<string>, rawKey: string): void {
  const key = rawKey.trim().replace(/^\/+/, '')
  if (!key) return
  target.add(key)
  if (/\.webp$/i.test(key)) {
    target.add(key.replace(/\.webp$/i, '.avif'))
    target.add(key.replace(/\.webp$/i, '-thumb.webp'))
  }
}

function collectReferencedKeys(): { referenced: Set<string>; caseCount: number } {
  if (!existsSync(CONTENT_CASES_DIR)) {
    throw new Error(`Missing cases directory: ${CONTENT_CASES_DIR}`)
  }

  const files = readdirSync(CONTENT_CASES_DIR)
    .filter((file) => file.endsWith('.md'))
    .sort()

  const referenced = new Set<string>()
  let caseCount = 0

  for (const file of files) {
    const raw = readFileSync(path.join(CONTENT_CASES_DIR, file), 'utf8')
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
    if (!match) {
      throw new Error(`content/cases/${file}: missing or invalid YAML frontmatter`)
    }
    const parsed = parseYaml(match[1]) as Record<string, unknown> | null
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error(`content/cases/${file}: frontmatter must be a YAML mapping`)
    }
    caseCount += 1

    const media = parsed.media
    if (!media || typeof media !== 'object' || Array.isArray(media)) continue
    const mediaObj = media as Record<string, unknown>

    if (typeof mediaObj.outputKey === 'string') {
      addVariantKeys(referenced, mediaObj.outputKey)
    }
    if (typeof mediaObj.referenceKey === 'string') {
      addVariantKeys(referenced, mediaObj.referenceKey)
    }
  }

  if (caseCount === 0) {
    throw new Error(
      'Parsed 0 cases under content/cases/ — aborting to avoid treating all R2 objects as orphaned.',
    )
  }

  return { referenced, caseCount }
}

function listRemoteObjects(
  cfBin: string,
  bucket: string,
  prefix: string,
  env: NodeJS.ProcessEnv,
): RemoteObject[] {
  const objects: RemoteObject[] = []
  let startAfter: string | undefined

  while (true) {
    const args = [
      'r2',
      'objects',
      'list',
      '--bucket-name',
      bucket,
      '--prefix',
      prefix,
      '--per-page',
      String(LIST_PAGE_SIZE),
      '-q',
    ]
    if (startAfter) {
      args.push('--start-after', startAfter)
    }

    let stdout: string
    try {
      stdout = execFileSync(cfBin, args, {
        cwd: ROOT_DIR,
        env,
        encoding: 'utf8',
      }).trim()
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      throw new Error(
        `cf list failed for ${bucket} (prefix "${prefix}"): ${message}\nRun "pnpm exec cf auth login" first (or set CLOUDFLARE_API_TOKEN for CI).`,
      )
    }

    if (!stdout) break
    const page = JSON.parse(stdout) as unknown
    if (!Array.isArray(page)) {
      throw new Error(`Unexpected cf r2 objects list JSON response for prefix "${prefix}".`)
    }
    if (page.length === 0) break

    for (const entry of page) {
      if (entry && typeof entry === 'object' && typeof (entry as RemoteObject).key === 'string') {
        objects.push(entry as RemoteObject)
      }
    }

    const lastKey = objects[objects.length - 1]?.key
    if (page.length < LIST_PAGE_SIZE || !lastKey || lastKey === startAfter) {
      break
    }
    startAfter = lastKey
  }

  return objects
}

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  return `${(bytes / 1024).toFixed(1)} KB`
}

function main(): void {
  loadLocalEnv()
  const parsed = parseArgs(process.argv.slice(2))
  if (!parsed) {
    printUsage()
    return
  }

  const storage = JSON.parse(readFileSync(STORAGE_CONFIG_PATH, 'utf8')) as StorageConfig
  const bucket = process.env.R2_BUCKET || storage.bucket
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID || storage.accountId
  const keyPrefix = storage.keyPrefix.replace(/^\/+|\/+$/g, '')
  const prefix = parsed.caseSlug ? `${keyPrefix}/${parsed.caseSlug}/` : `${keyPrefix}/`

  const { referenced, caseCount } = collectReferencedKeys()
  const cfBin = resolveCfBin()
  const env = {
    ...process.env,
    CLOUDFLARE_ACCOUNT_ID: accountId,
  }

  const remote = listRemoteObjects(cfBin, bucket, prefix, env)
  const orphans = remote.filter((obj) => !referenced.has(obj.key))
  const activeCount = remote.length - orphans.length
  const orphanBytes = orphans.reduce((sum, obj) => sum + (obj.size ?? 0), 0)

  console.log(
    `[prune-assets] Scanned ${remote.length} object(s) in ${bucket}/${prefix} against ${caseCount} case(s) (${activeCount} active, ${orphans.length} orphaned, ${formatBytes(orphanBytes)}).`,
  )

  if (orphans.length === 0) {
    console.log('[prune-assets] No orphaned objects found.')
    return
  }

  const byCase = new Map<string, RemoteObject[]>()
  for (const obj of orphans) {
    const folder = obj.key.split('/')[1] ?? '(root)'
    const list = byCase.get(folder) ?? []
    list.push(obj)
    byCase.set(folder, list)
  }

  for (const [folder, items] of [...byCase.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    const folderBytes = items.reduce((sum, obj) => sum + (obj.size ?? 0), 0)
    console.log(`\n  ${folder} (${items.length} object(s), ${formatBytes(folderBytes)}):`)
    for (const item of items) {
      const sizeStr = typeof item.size === 'number' ? ` (${formatBytes(item.size)})` : ''
      console.log(`    - ${item.key}${sizeStr}`)
    }
  }

  if (!parsed.execute) {
    console.log(
      '\n[prune-assets] Dry run complete (nothing deleted). Deploy the updated site first, then run "pnpm asset:prune --execute" to delete these orphaned objects from R2.',
    )
    return
  }

  const keys = orphans.map((obj) => obj.key)
  let deleted = 0
  for (let i = 0; i < keys.length; i += BULK_DELETE_BATCH_SIZE) {
    const batch = keys.slice(i, i + BULK_DELETE_BATCH_SIZE)
    try {
      execFileSync(
        cfBin,
        [
          'r2',
          'objects',
          'bulk-delete',
          '--bucket-name',
          bucket,
          '--force',
          '--body',
          JSON.stringify(batch),
        ],
        {
          cwd: ROOT_DIR,
          env,
          stdio: 'inherit',
        },
      )
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      throw new Error(`cf bulk-delete failed after deleting ${deleted} object(s): ${message}`)
    }
    deleted += batch.length
  }

  console.log(
    `\n[prune-assets] Deleted ${deleted} orphaned object(s) (${formatBytes(orphanBytes)}) from ${bucket}.`,
  )
}

try {
  main()
} catch (err: unknown) {
  console.error('[prune-assets]', err instanceof Error ? err.message : err)
  process.exitCode = 1
}
