import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const ROOT_DIR = path.resolve(__dirname, '..')
export const SHARED_DIR = path.join(ROOT_DIR, 'shared')
export const SKILLS_DIR = path.join(ROOT_DIR, 'skills')

const SHARED_BLOCK_RE = /<!--\s*image-skills:shared\s*\r?\n([\s\S]*?)-->/

export type SyncResult = {
  skill: string
  declared: string[]
  updated: string[]
  removed: string[]
  missing: string[]
}

export function parseDeclaredShared(markdown: string): string[] {
  const match = markdown.match(SHARED_BLOCK_RE)
  if (!match) return []
  return match[1]
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith('#'))
}

function listFilesRecursive(dir: string, baseDir: string = dir): string[] {
  if (!existsSync(dir)) return []
  const entries = readdirSync(dir, { withFileTypes: true })
  const files: string[] = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...listFilesRecursive(full, baseDir))
    } else if (entry.isFile()) {
      files.push(path.relative(baseDir, full).replaceAll(path.sep, '/'))
    }
  }
  return files.sort()
}

function pruneEmptyDirs(dir: string, stopAt: string): void {
  if (dir === stopAt || !existsSync(dir)) return
  const entries = readdirSync(dir)
  if (entries.length === 0) {
    rmSync(dir, { recursive: true, force: true })
    pruneEmptyDirs(path.dirname(dir), stopAt)
  }
}

export function syncAllSkills(options: { checkOnly?: boolean; stage?: boolean } = {}): {
  results: SyncResult[]
  hasErrors: boolean
  hasDrift: boolean
} {
  const { checkOnly = false, stage = false } = options
  const skillDirs = readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()

  const results: SyncResult[] = []
  let hasErrors = false
  let hasDrift = false

  for (const skill of skillDirs) {
    const skillFile = path.join(SKILLS_DIR, skill, 'SKILL.md')
    if (!existsSync(skillFile)) continue

    const markdown = readFileSync(skillFile, 'utf8')
    const declared = parseDeclaredShared(markdown)
    const declaredSet = new Set(declared)
    const targetRoot = path.join(SKILLS_DIR, skill, 'references', 'shared')

    const updated: string[] = []
    const removed: string[] = []
    const missing: string[] = []

    for (const relPath of declared) {
      const normalized = relPath.replaceAll('\\', '/')
      if (normalized.startsWith('/') || normalized.includes('..')) {
        missing.push(relPath)
        hasErrors = true
        continue
      }
      const sourcePath = path.join(SHARED_DIR, normalized)
      if (!existsSync(sourcePath)) {
        missing.push(normalized)
        hasErrors = true
        continue
      }

      const targetPath = path.join(targetRoot, normalized)
      const sourceBuf = readFileSync(sourcePath)
      const isSame = existsSync(targetPath) && readFileSync(targetPath).equals(sourceBuf)

      if (!isSame) {
        updated.push(normalized)
        hasDrift = true
        if (!checkOnly) {
          mkdirSync(path.dirname(targetPath), { recursive: true })
          writeFileSync(targetPath, sourceBuf)
        }
      }
    }

    const existingFiles = listFilesRecursive(targetRoot)
    for (const existingRel of existingFiles) {
      if (!declaredSet.has(existingRel)) {
        removed.push(existingRel)
        hasDrift = true
        if (!checkOnly) {
          const orphanPath = path.join(targetRoot, existingRel)
          rmSync(orphanPath, { force: true })
          pruneEmptyDirs(path.dirname(orphanPath), targetRoot)
        }
      }
    }

    if (
      stage &&
      !checkOnly &&
      (updated.length > 0 || removed.length > 0) &&
      existsSync(targetRoot)
    ) {
      const relTarget = path.relative(ROOT_DIR, targetRoot)
      execFileSync('git', ['add', '-A', relTarget], { cwd: ROOT_DIR, stdio: 'inherit' })
    }

    results.push({ skill, declared, updated, removed, missing })
  }

  return { results, hasErrors, hasDrift }
}

function isMainModule(): boolean {
  const entry = process.argv[1]
  return Boolean(entry && path.resolve(entry) === fileURLToPath(import.meta.url))
}

if (isMainModule()) {
  // Ignore trailing positional filenames passed by `vp staged`
  const flags = new Set(process.argv.slice(2).filter((arg) => arg.startsWith('--')))
  const checkOnly = flags.has('--check')
  const stage = flags.has('--stage')

  const { results, hasErrors, hasDrift } = syncAllSkills({ checkOnly, stage })

  for (const res of results) {
    if (res.missing.length > 0) {
      console.error(`[sync-skills] ${res.skill}: missing shared sources: ${res.missing.join(', ')}`)
    }
    if (res.updated.length > 0) {
      const verb = checkOnly ? 'out of date' : 'synced'
      console.log(
        `[sync-skills] ${res.skill}: ${verb} ${res.updated.length} file(s): ${res.updated.join(', ')}`,
      )
    }
    if (res.removed.length > 0) {
      const verb = checkOnly ? 'orphaned' : 'removed'
      console.log(
        `[sync-skills] ${res.skill}: ${verb} ${res.removed.length} file(s): ${res.removed.join(', ')}`,
      )
    }
    if (res.missing.length === 0 && res.updated.length === 0 && res.removed.length === 0) {
      console.log(`[sync-skills] ${res.skill}: up to date (${res.declared.length} shared file(s))`)
    }
  }

  if (hasErrors || (checkOnly && hasDrift)) {
    process.exitCode = 1
  }
}
