import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import sharp from 'sharp'
import { buildCfEnv, R2, resolveCfBin, ROOT_DIR } from './r2.ts'

type Role = 'output' | 'reference'

type VariantSpec = {
  key: string
  filename: string
  contentType: string
  buffer: Buffer
  width: number
  height: number
}

function printUsage(): void {
  console.log(
    [
      'Usage: pnpm asset:upload <local-image> --case <case-slug> [--role output|reference] [--dry-run]',
      '',
      'Options:',
      '  --case <slug>    Target case slug under content/cases/ (required)',
      '  --role <role>    Asset role: output (default) or reference',
      '  --dry-run        Encode variants and print sizes/URLs without uploading via cf',
    ].join('\n'),
  )
}

function parseArgs(argv: string[]): {
  inputPath: string
  caseSlug: string
  role: Role
  dryRun: boolean
} | null {
  let inputPath = ''
  let caseSlug = ''
  let role: Role = 'output'
  let dryRun = false

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === '--help' || arg === '-h') return null
    if (arg === '--dry-run') {
      dryRun = true
      continue
    }
    if (arg === '--case') {
      caseSlug = argv[i + 1] ?? ''
      i += 1
      continue
    }
    if (arg === '--role') {
      const value = argv[i + 1]
      if (value !== 'output' && value !== 'reference') {
        throw new Error(`Invalid --role "${String(value)}". Expected "output" or "reference".`)
      }
      role = value
      i += 1
      continue
    }
    if (!arg.startsWith('-') && !inputPath) {
      inputPath = arg
      continue
    }
    throw new Error(`Unexpected argument: ${arg}`)
  }

  if (!inputPath || !caseSlug) return null
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(caseSlug)) {
    throw new Error(`Invalid --case slug "${caseSlug}". Use lowercase kebab-case.`)
  }
  return { inputPath, caseSlug, role, dryRun }
}

async function encodeVariants(
  inputPath: string,
  keyPrefix: string,
  caseSlug: string,
  role: Role,
): Promise<VariantSpec[]> {
  const source = sharp(inputPath).rotate()
  const baseKey = `${keyPrefix}/${caseSlug}/${role}`

  const [webpResult, avifResult, thumbResult] = await Promise.all([
    source
      .clone()
      .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 86 })
      .toBuffer({ resolveWithObject: true }),
    source
      .clone()
      .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
      .avif({ quality: 72 })
      .toBuffer({ resolveWithObject: true }),
    source
      .clone()
      .resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true }),
  ])

  return [
    {
      key: `${baseKey}.webp`,
      filename: `${role}.webp`,
      contentType: 'image/webp',
      buffer: webpResult.data,
      width: webpResult.info.width,
      height: webpResult.info.height,
    },
    {
      key: `${baseKey}.avif`,
      filename: `${role}.avif`,
      contentType: 'image/avif',
      buffer: avifResult.data,
      width: avifResult.info.width,
      height: avifResult.info.height,
    },
    {
      key: `${baseKey}-thumb.webp`,
      filename: `${role}-thumb.webp`,
      contentType: 'image/webp',
      buffer: thumbResult.data,
      width: thumbResult.info.width,
      height: thumbResult.info.height,
    },
  ]
}

async function main(): Promise<void> {
  const parsed = parseArgs(process.argv.slice(2))
  if (!parsed) {
    printUsage()
    process.exitCode = 1
    return
  }

  const resolvedInput = path.resolve(process.cwd(), parsed.inputPath)
  const variants = await encodeVariants(resolvedInput, R2.keyPrefix, parsed.caseSlug, parsed.role)

  console.log(
    `[upload-asset] Prepared ${variants.length} EXIF-stripped variants from ${parsed.inputPath}:`,
  )
  for (const variant of variants) {
    const kb = (variant.buffer.byteLength / 1024).toFixed(1)
    const targetUrl = `${R2.publicBaseUrl}/${variant.key}`
    console.log(
      `  - ${variant.key} (${variant.width}x${variant.height}, ${kb} KB, ${variant.contentType}) -> ${targetUrl}`,
    )
  }

  if (parsed.dryRun) {
    const primary = variants[0]
    const keyField = parsed.role === 'output' ? 'outputKey' : 'referenceKey'
    console.log(
      '\n[upload-asset] Dry run complete (nothing uploaded). Suggested frontmatter fields:',
    )
    console.log(
      [
        'media:',
        '  status: ready',
        `  ${keyField}: ${primary.key}`,
        `  width: ${primary.width}`,
        `  height: ${primary.height}`,
      ].join('\n'),
    )
    return
  }

  const cfBin = resolveCfBin()
  const env = buildCfEnv()
  const tempDir = mkdtempSync(path.join(tmpdir(), 'image-skills-r2-'))

  try {
    for (const variant of variants) {
      const tmpFilePath = path.join(tempDir, variant.filename)
      writeFileSync(tmpFilePath, variant.buffer)
      try {
        execFileSync(
          cfBin,
          [
            'r2',
            'objects',
            'put',
            variant.key,
            '--bucket-name',
            R2.bucket,
            '--content-type',
            variant.contentType,
            '--file',
            tmpFilePath,
          ],
          {
            cwd: ROOT_DIR,
            env,
            stdio: 'inherit',
          },
        )
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err)
        throw new Error(
          `cf upload failed for ${R2.bucket}/${variant.key}: ${message}\nRun "pnpm exec cf auth login" first (or set CLOUDFLARE_API_TOKEN for CI).`,
        )
      }
      const publicUrl = `${R2.publicBaseUrl}/${variant.key}`
      console.log(`[upload-asset] Uploaded -> ${publicUrl}`)
    }
  } finally {
    rmSync(tempDir, { recursive: true, force: true })
  }

  const primary = variants[0]
  const keyField = parsed.role === 'output' ? 'outputKey' : 'referenceKey'
  console.log(`\n[upload-asset] Paste into content/cases/${parsed.caseSlug}.md:`)
  console.log(
    [
      'media:',
      '  status: ready',
      `  ${keyField}: ${primary.key}`,
      `  width: ${primary.width}`,
      `  height: ${primary.height}`,
    ].join('\n'),
  )
}

main().catch((err: unknown) => {
  console.error('[upload-asset]', err instanceof Error ? err.message : err)
  process.exitCode = 1
})
