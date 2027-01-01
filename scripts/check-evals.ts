import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse as parseYaml } from 'yaml'
import {
  parseDeclaredExampleGroups,
  ROOT_DIR,
  SKILLS_DIR,
  slugifyHeading,
  syncAllSkills,
} from './sync-skills.ts'

const CONTENT_CASES_DIR = path.join(ROOT_DIR, 'content', 'cases')
const TRIGGERS_FILE = path.join(ROOT_DIR, 'evals', 'triggers.json')

const REQUIRED_HEADINGS = [
  'Trigger & Anti-Trigger',
  'Input Contract',
  'Prompt Compiler',
  'Veto Checklist',
]

const BANNED_SLOP_RE =
  /\b(masterpiece|best quality|top quality|8k|4k|16k|ultra[- ]?detailed|insanely detailed|hyper[- ]?detailed|trending on artstation|award[- ]winning|hyperrealistic|unreal engine|octane render)\b/i

const NEGATED_TEXT_CLAUSES_RE =
  /\b(?:zero|no|without)\s+(?:visible\s+)?(?:text|calligraphy|titles?|red artist seals?|seals?|watermarks?|signatures?|captions?|subtitles?|decorative borders?|borders?|black (?:top\/bottom )?(?:cinema )?letterbox bars?|letterbox bars?|gibberish glyphs?|ui overlays?)\b/gi

const FORBIDDEN_GUOFENG_TEXT_RE =
  /\b(calligraphy|title overlay|chinese text|caption|subtitle|watermarked|inscribed text|brush title)\b/i

const REQUIRED_CASE_FIELDS = [
  'title',
  'summary',
  'skill',
  'shotType',
  'aspectRatio',
  'tags',
  'prompt',
  'breakdown',
  'vetoNotes',
  'media',
]

const MARKDOWN_LINK_RE = /\[[^\]]+\]\(([^)]+)\)/g

type TriggerEntry = {
  query: string
  should_trigger: boolean
}

type TriggersMap = Record<string, TriggerEntry[]>

function extractFrontmatter(
  markdown: string,
): { data: Record<string, unknown>; body: string } | null {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return null
  const parsed = parseYaml(match[1])
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null
  return { data: parsed as Record<string, unknown>, body: match[2] }
}

function collectMarkdownFiles(dir: string): string[] {
  if (!existsSync(dir)) return []
  const entries = readdirSync(dir, { withFileTypes: true })
  const out: string[] = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      out.push(...collectMarkdownFiles(full))
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(full)
    }
  }
  return out.sort()
}

function runChecks(): void {
  const errors: string[] = []
  const skillNames = readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()

  if (skillNames.length === 0) {
    errors.push('No skill directories found under skills/.')
  }

  // 1. Skill structure & standalone relative link integrity
  for (const slug of skillNames) {
    const skillDir = path.join(SKILLS_DIR, slug)
    const skillFile = path.join(skillDir, 'SKILL.md')
    if (!existsSync(skillFile)) {
      errors.push(`[skills/${slug}] Missing SKILL.md`)
      continue
    }

    const raw = readFileSync(skillFile, 'utf8')
    const fm = extractFrontmatter(raw)
    if (!fm) {
      errors.push(`[skills/${slug}] Missing or invalid YAML frontmatter`)
      continue
    }

    if (fm.data.name !== slug) {
      errors.push(
        `[skills/${slug}] Frontmatter name "${String(fm.data.name)}" does not match directory "${slug}"`,
      )
    }
    const desc = typeof fm.data.description === 'string' ? fm.data.description.trim() : ''
    if (desc.length < 40) {
      errors.push(
        `[skills/${slug}] Frontmatter description must be at least 40 characters (got ${desc.length})`,
      )
    }

    for (const heading of REQUIRED_HEADINGS) {
      const re = new RegExp(`^##\\s+\\d*\\.?\\s*${heading.replaceAll('&', '\\&')}\\b`, 'm')
      if (!re.test(fm.body)) {
        errors.push(`[skills/${slug}] Missing required section heading "${heading}"`)
      }
    }

    for (const mdFile of collectMarkdownFiles(skillDir)) {
      const content = readFileSync(mdFile, 'utf8')
      const relFile = path.relative(ROOT_DIR, mdFile)
      for (const match of content.matchAll(MARKDOWN_LINK_RE)) {
        const href = match[1].trim()
        if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#'))
          continue
        if (href.includes('../')) {
          errors.push(`[${relFile}] Escaping parent link "${href}" breaks standalone skill install`)
          continue
        }
        const cleanHref = href.split('#')[0]
        if (cleanHref.startsWith('./') || cleanHref.startsWith('references/')) {
          const resolved = path.resolve(path.dirname(mdFile), cleanHref)
          if (!existsSync(resolved)) {
            errors.push(`[${relFile}] Broken relative link "${href}"`)
          }
        }
      }
    }
  }
  console.log(
    `[check-evals] Checked ${skillNames.length} skill(s) for structure and standalone links.`,
  )

  // 2. Shared & examples sync freshness
  const sync = syncAllSkills({ checkOnly: true })
  if (sync.hasErrors || sync.hasDrift) {
    for (const res of sync.results) {
      if (res.missing.length > 0) {
        errors.push(`[sync] ${res.skill}: missing shared source(s): ${res.missing.join(', ')}`)
      }
      if (res.updated.length > 0) {
        errors.push(
          `[sync] ${res.skill}: out-of-date synced file(s): ${res.updated.join(', ')} (run pnpm skills:sync)`,
        )
      }
      if (res.removed.length > 0) {
        errors.push(
          `[sync] ${res.skill}: orphaned synced file(s): ${res.removed.join(', ')} (run pnpm skills:sync)`,
        )
      }
      if (res.exampleErrors.length > 0) {
        errors.push(`[sync] ${res.skill}: example sync error(s): ${res.exampleErrors.join('; ')}`)
      }
      if (res.exampleUpdated.length > 0) {
        errors.push(
          `[sync] ${res.skill}: out-of-date example file(s): ${res.exampleUpdated.join(', ')} (run pnpm skills:sync)`,
        )
      }
      if (res.exampleRemoved.length > 0) {
        errors.push(
          `[sync] ${res.skill}: orphaned example file(s): ${res.exampleRemoved.join(', ')} (run pnpm skills:sync)`,
        )
      }
    }
  } else {
    console.log('[check-evals] Shared references and curated examples are synced and fresh.')
  }

  // 3. Trigger suite validation
  if (!existsSync(TRIGGERS_FILE)) {
    errors.push('[evals/triggers.json] File missing')
  } else {
    const triggers = JSON.parse(readFileSync(TRIGGERS_FILE, 'utf8')) as TriggersMap
    for (const slug of skillNames) {
      const entries = triggers[slug]
      if (!Array.isArray(entries)) {
        errors.push(`[evals/triggers.json] Missing trigger suite array for "${slug}"`)
        continue
      }
      const pos = entries.filter(
        (e) => e.should_trigger === true && e.query.trim().length > 10,
      ).length
      const neg = entries.filter(
        (e) => e.should_trigger === false && e.query.trim().length > 10,
      ).length
      if (pos < 5) {
        errors.push(
          `[evals/triggers.json] "${slug}" needs >= 5 should_trigger=true queries (got ${pos})`,
        )
      }
      if (neg < 5) {
        errors.push(
          `[evals/triggers.json] "${slug}" needs >= 5 should_trigger=false queries (got ${neg})`,
        )
      }
    }
    console.log(`[check-evals] Verified trigger suite coverage for ${skillNames.length} skill(s).`)
  }

  // 4. Content cases & prompt veto linter
  const caseFiles = existsSync(CONTENT_CASES_DIR)
    ? readdirSync(CONTENT_CASES_DIR)
        .filter((f) => f.endsWith('.md'))
        .sort()
    : []
  if (caseFiles.length === 0) {
    errors.push('[content/cases] No gallery case Markdown files found.')
  }

  const exampleOrdersBySkill = new Map<string, Map<number, string>>()
  const exampleCountsBySkill = new Map<string, number>()

  for (const file of caseFiles) {
    const full = path.join(CONTENT_CASES_DIR, file)
    const fm = extractFrontmatter(readFileSync(full, 'utf8'))
    if (!fm) {
      errors.push(`[content/cases/${file}] Missing or invalid YAML frontmatter`)
      continue
    }

    for (const field of REQUIRED_CASE_FIELDS) {
      if (!(field in fm.data) || fm.data[field] === undefined || fm.data[field] === null) {
        errors.push(`[content/cases/${file}] Missing required field "${field}"`)
      }
    }

    const skillRef = String(fm.data.skill ?? '')
    if (!skillNames.includes(skillRef)) {
      errors.push(`[content/cases/${file}] Unknown skill "${skillRef}"`)
    }

    if ('model' in fm.data) {
      errors.push(`[content/cases/${file}] Disallowed field "model" (prompts are universal)`)
    }

    for (const arrayField of ['tags', 'breakdown', 'vetoNotes'] as const) {
      const val = fm.data[arrayField]
      if (!Array.isArray(val) || !val.every((item) => typeof item === 'string')) {
        errors.push(`[content/cases/${file}] Field "${arrayField}" must be an array of strings`)
      }
    }

    const media = fm.data.media
    if (media && typeof media === 'object' && !Array.isArray(media)) {
      const mediaObj = media as Record<string, unknown>
      if (mediaObj.status === 'ready') {
        if (typeof mediaObj.outputKey !== 'string' || !mediaObj.outputKey.trim()) {
          errors.push(`[content/cases/${file}] media.status=ready requires non-empty outputKey`)
        }
        if ('referenceKey' in mediaObj && mediaObj.referenceKey !== undefined) {
          if (typeof mediaObj.referenceKey !== 'string' || !mediaObj.referenceKey.trim()) {
            errors.push(`[content/cases/${file}] media.referenceKey must be a non-empty string`)
          }
        }
      }
    }

    if ('skillExample' in fm.data && fm.data.skillExample !== undefined) {
      const se = fm.data.skillExample
      if (!se || typeof se !== 'object' || Array.isArray(se)) {
        errors.push(`[content/cases/${file}] Field "skillExample" must be an object`)
      } else {
        const seObj = se as Record<string, unknown>
        if (typeof seObj.group !== 'string' || !seObj.group.trim()) {
          errors.push(`[content/cases/${file}] skillExample.group must be a non-empty string`)
        }
        if (typeof seObj.order !== 'number' || !Number.isInteger(seObj.order) || seObj.order <= 0) {
          errors.push(`[content/cases/${file}] skillExample.order must be a positive integer`)
        } else {
          const orders = exampleOrdersBySkill.get(skillRef) ?? new Map<number, string>()
          const prev = orders.get(seObj.order)
          if (prev) {
            errors.push(
              `[content/cases/${file}] Duplicate skillExample.order=${seObj.order} for "${skillRef}" (already used by ${prev})`,
            )
          } else {
            orders.set(seObj.order, file)
            exampleOrdersBySkill.set(skillRef, orders)
          }
        }
        if (typeof seObj.useWhen !== 'string' || !seObj.useWhen.trim()) {
          errors.push(`[content/cases/${file}] skillExample.useWhen must be a non-empty string`)
        }
        if (
          seObj.mode !== undefined &&
          seObj.mode !== 'full-replica' &&
          seObj.mode !== 'style-only' &&
          seObj.mode !== 'composition-only' &&
          seObj.mode !== 'diff-revision'
        ) {
          errors.push(`[content/cases/${file}] Invalid skillExample.mode "${String(seObj.mode)}"`)
        }
        exampleCountsBySkill.set(skillRef, (exampleCountsBySkill.get(skillRef) ?? 0) + 1)
      }
    }

    const promptText = typeof fm.data.prompt === 'string' ? fm.data.prompt : ''
    if (promptText.trim().length < 40) {
      errors.push(`[content/cases/${file}] Prompt is unexpectedly short`)
    }
    const slopMatch = promptText.match(BANNED_SLOP_RE)
    if (slopMatch) {
      errors.push(`[content/cases/${file}] Banned slop token found in prompt: "${slopMatch[0]}"`)
    }

    if (skillRef === 'guofeng-ink-epic') {
      const stripped = promptText.replace(NEGATED_TEXT_CLAUSES_RE, '')
      const textMatch = stripped.match(FORBIDDEN_GUOFENG_TEXT_RE)
      if (textMatch) {
        errors.push(
          `[content/cases/${file}] guofeng-ink-epic prompt must not request visible text/calligraphy (matched "${textMatch[0]}")`,
        )
      }
    }
  }
  console.log(
    `[check-evals] Audited ${caseFiles.length} gallery case(s) against prompt veto rules.`,
  )

  // 5. Curated examples coverage, anchors, and slop audit per skill
  for (const slug of skillNames) {
    const skillFile = path.join(SKILLS_DIR, slug, 'SKILL.md')
    if (!existsSync(skillFile)) continue
    const groups = parseDeclaredExampleGroups(readFileSync(skillFile, 'utf8'))
    if (groups.length === 0) continue

    const count = exampleCountsBySkill.get(slug) ?? 0
    if (count < 10) {
      errors.push(`[skills/${slug}] Needs >= 10 curated skillExample cases (got ${count})`)
    }

    const examplesDir = path.join(SKILLS_DIR, slug, 'references', 'examples')
    const indexPath = path.join(examplesDir, 'INDEX.md')
    if (!existsSync(indexPath)) {
      errors.push(`[skills/${slug}] Missing references/examples/INDEX.md`)
      continue
    }

    for (const group of groups) {
      const groupPath = path.join(examplesDir, `${group.slug}.md`)
      if (!existsSync(groupPath)) {
        errors.push(`[skills/${slug}] Missing declared example group file ${group.slug}.md`)
      }
    }

    const indexContent = readFileSync(indexPath, 'utf8')
    for (const match of indexContent.matchAll(MARKDOWN_LINK_RE)) {
      const href = match[1].trim()
      if (!href.startsWith('./')) continue
      const [filePart, anchorPart] = href.split('#')
      const targetPath = path.resolve(examplesDir, filePart)
      if (!existsSync(targetPath)) {
        errors.push(`[skills/${slug}/references/examples/INDEX.md] Missing target "${filePart}"`)
        continue
      }
      if (anchorPart) {
        const targetContent = readFileSync(targetPath, 'utf8')
        const headings = [...targetContent.matchAll(/^#{1,6}\s+(.+)$/gm)].map((m) =>
          slugifyHeading(m[1]),
        )
        if (!headings.includes(anchorPart)) {
          errors.push(
            `[skills/${slug}/references/examples/INDEX.md] Unresolved anchor "#${anchorPart}" in ${filePart}`,
          )
        }
      }
    }

    for (const exFile of collectMarkdownFiles(examplesDir)) {
      const exText = readFileSync(exFile, 'utf8')
      const slopMatch = exText.match(BANNED_SLOP_RE)
      if (slopMatch) {
        errors.push(
          `[${path.relative(ROOT_DIR, exFile)}] Banned slop token found: "${slopMatch[0]}"`,
        )
      }
    }
  }
  console.log('[check-evals] Verified curated example packs and anchors.')

  if (errors.length > 0) {
    console.error(`\n[check-evals] FAILED with ${errors.length} error(s):`)
    for (const err of errors) {
      console.error(`  - ${err}`)
    }
    process.exitCode = 1
    return
  }

  console.log('\n[check-evals] All checks passed.')
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runChecks()
}
