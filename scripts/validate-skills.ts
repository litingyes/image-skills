import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse as parseYaml } from 'yaml'
import {
  parseDeclaredExampleGroups,
  parseDeclaredValidateRules,
  ROOT_DIR,
  SKILLS_DIR,
  slugifyHeading,
  syncAllSkills,
} from './sync-skills.ts'

const CONTENT_CASES_DIR = path.join(ROOT_DIR, 'content', 'cases')
const EVAL_SUITES_DIR = path.join(ROOT_DIR, 'evals', 'suites')

const VALID_EVAL_CATEGORIES = new Set(['core', 'edge', 'boundary', 'template'])
const VALID_EVAL_MODES = new Set([
  'compile',
  'boundary-strip-and-compile',
  'boundary-clarify-or-decline',
])
const VALID_EVAL_CHECK_TYPES = new Set(['prompt-regex', 'prompt-forbid-unnegated', 'output-regex'])
const KEBAB_CASE_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const REQUIRED_HEADINGS = [
  'Scope & Boundaries',
  'Input Contract',
  'Prompt Compiler',
  'Veto Checklist',
]

const MIN_DESCRIPTION_LENGTH = 40
const MAX_DESCRIPTION_LENGTH = 320

const SUPPORTED_VALIDATE_RULES = new Set(['no-visible-text'])

const BANNED_SLOP_RE =
  /\b(masterpiece|best quality|top quality|8k|4k|16k|ultra[- ]?detailed|insanely detailed|hyper[- ]?detailed|trending on artstation|award[- ]winning|hyperrealistic|unreal engine|octane render)\b/i

const NEGATED_TEXT_CLAUSES_RE =
  /\b(?:zero|no|without)\s+(?:visible\s+)?(?:text|calligraphy|titles?|red artist seals?|seals?|watermarks?|signatures?|captions?|subtitles?|decorative borders?|borders?|black (?:top\/bottom )?(?:cinema )?letterbox bars?|letterbox bars?|gibberish glyphs?|ui overlays?)\b/gi

const FORBIDDEN_VISIBLE_TEXT_RE =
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

function runValidation(): void {
  const errors: string[] = []
  const validateRulesBySkill = new Map<string, Set<string>>()

  const skillNames = readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()

  if (skillNames.length === 0) {
    errors.push('No skill directories found under skills/.')
  }

  // 1. Skill structure, concise frontmatter, validate declarations & standalone links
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
    if (desc.length < MIN_DESCRIPTION_LENGTH || desc.length > MAX_DESCRIPTION_LENGTH) {
      errors.push(
        `[skills/${slug}] Frontmatter description must be ${MIN_DESCRIPTION_LENGTH}-${MAX_DESCRIPTION_LENGTH} characters (got ${desc.length})`,
      )
    }

    for (const heading of REQUIRED_HEADINGS) {
      const re = new RegExp(`^##\\s+\\d*\\.?\\s*${heading.replaceAll('&', '\\&')}\\b`, 'm')
      if (!re.test(fm.body)) {
        errors.push(`[skills/${slug}] Missing required section heading "${heading}"`)
      }
    }

    if (/<!--\s*image-skills:shared\b/.test(raw)) {
      errors.push(`[skills/${slug}] Legacy "image-skills:shared" comment is no longer supported`)
    }
    const legacySharedDir = path.join(skillDir, 'references', 'shared')
    if (existsSync(legacySharedDir)) {
      errors.push(`[skills/${slug}] Legacy references/shared/ directory must be removed`)
    }

    const declaredRules = parseDeclaredValidateRules(raw)
    const ruleSet = new Set<string>()
    for (const rule of declaredRules) {
      if (!SUPPORTED_VALIDATE_RULES.has(rule)) {
        errors.push(`[skills/${slug}] Unknown image-skills:validate rule "${rule}"`)
        continue
      }
      ruleSet.add(rule)
    }
    validateRulesBySkill.set(slug, ruleSet)

    for (const mdFile of collectMarkdownFiles(skillDir)) {
      const content = readFileSync(mdFile, 'utf8')
      const relFile = path.relative(ROOT_DIR, mdFile)
      for (const match of content.matchAll(MARKDOWN_LINK_RE)) {
        const href = match[1].trim()
        if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) {
          continue
        }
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
    `[validate-skills] Checked ${skillNames.length} skill(s) for structure, frontmatter, and standalone links.`,
  )

  // 2. Curated examples sync freshness
  const sync = syncAllSkills({ checkOnly: true })
  if (sync.hasErrors || sync.hasDrift) {
    for (const res of sync.results) {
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
    console.log('[validate-skills] Curated examples are synced and fresh.')
  }

  // 3. Content cases & prompt veto linter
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
        if (seObj.mode !== undefined && seObj.mode !== 'style-only') {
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

    if (validateRulesBySkill.get(skillRef)?.has('no-visible-text')) {
      const stripped = promptText.replace(NEGATED_TEXT_CLAUSES_RE, '')
      const textMatch = stripped.match(FORBIDDEN_VISIBLE_TEXT_RE)
      if (textMatch) {
        errors.push(
          `[content/cases/${file}] "${skillRef}" declares no-visible-text; prompt must not request visible text/calligraphy (matched "${textMatch[0]}")`,
        )
      }
    }
  }
  console.log(
    `[validate-skills] Audited ${caseFiles.length} gallery case(s) against prompt veto rules.`,
  )

  // 4. Curated examples coverage, single-group vs multi-group index hygiene, anchors & slop audit
  for (const slug of skillNames) {
    const skillFile = path.join(SKILLS_DIR, slug, 'SKILL.md')
    if (!existsSync(skillFile)) continue
    const groups = parseDeclaredExampleGroups(readFileSync(skillFile, 'utf8'))
    if (groups.length === 0) continue

    const count = exampleCountsBySkill.get(slug) ?? 0
    if (count < 1) {
      errors.push(`[skills/${slug}] Needs >= 1 curated skillExample case (got ${count})`)
    }

    const examplesDir = path.join(SKILLS_DIR, slug, 'references', 'examples')
    const indexPath = path.join(examplesDir, 'INDEX.md')

    for (const group of groups) {
      const groupPath = path.join(examplesDir, `${group.slug}.md`)
      if (!existsSync(groupPath)) {
        errors.push(`[skills/${slug}] Missing declared example group file ${group.slug}.md`)
      }
    }

    if (groups.length >= 2) {
      if (!existsSync(indexPath)) {
        errors.push(`[skills/${slug}] Missing references/examples/INDEX.md`)
      } else {
        const indexContent = readFileSync(indexPath, 'utf8')
        for (const match of indexContent.matchAll(MARKDOWN_LINK_RE)) {
          const href = match[1].trim()
          if (!href.startsWith('./')) continue
          const [filePart, anchorPart] = href.split('#')
          const targetPath = path.resolve(examplesDir, filePart)
          if (!existsSync(targetPath)) {
            errors.push(
              `[skills/${slug}/references/examples/INDEX.md] Missing target "${filePart}"`,
            )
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
      }
    } else if (existsSync(indexPath)) {
      errors.push(
        `[skills/${slug}] Single-group skill must not keep redundant references/examples/INDEX.md (run pnpm skills:sync)`,
      )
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
  console.log('[validate-skills] Verified curated example packs and anchors.')

  // 5. Eval benchmark suites schema & regex validity
  if (!existsSync(EVAL_SUITES_DIR)) {
    errors.push('[evals/suites] Directory missing')
  } else {
    const suiteFiles = readdirSync(EVAL_SUITES_DIR)
      .filter((f) => f.endsWith('.json'))
      .sort()
    const skillSet = new Set(skillNames)

    for (const file of suiteFiles) {
      const slug = file.replace(/\.json$/, '')
      if (!skillSet.has(slug)) {
        errors.push(`[evals/suites/${file}] Orphaned suite does not match any skill under skills/`)
      }
    }

    for (const slug of skillNames) {
      const suitePath = path.join(EVAL_SUITES_DIR, `${slug}.json`)
      if (!existsSync(suitePath)) {
        errors.push(`[evals/suites/${slug}.json] Missing benchmark suite for skill "${slug}"`)
        continue
      }

      let suite: Record<string, unknown>
      try {
        const parsed = JSON.parse(readFileSync(suitePath, 'utf8'))
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          errors.push(`[evals/suites/${slug}.json] Suite root must be a JSON object`)
          continue
        }
        suite = parsed as Record<string, unknown>
      } catch (err) {
        errors.push(`[evals/suites/${slug}.json] Invalid JSON: ${(err as Error).message}`)
        continue
      }

      if (suite.skill !== slug) {
        errors.push(
          `[evals/suites/${slug}.json] suite.skill "${String(suite.skill)}" must match "${slug}"`,
        )
      }
      if (
        typeof suite.version !== 'number' ||
        !Number.isInteger(suite.version) ||
        suite.version < 1
      ) {
        errors.push(`[evals/suites/${slug}.json] suite.version must be a positive integer`)
      }

      const defects = suite.visualDefects
      if (!Array.isArray(defects) || defects.length === 0) {
        errors.push(`[evals/suites/${slug}.json] visualDefects must be a non-empty array`)
      } else {
        const defectIds = new Set<string>()
        for (const item of defects) {
          if (!item || typeof item !== 'object' || Array.isArray(item)) {
            errors.push(`[evals/suites/${slug}.json] visualDefects entries must be objects`)
            continue
          }
          const d = item as Record<string, unknown>
          const dId = typeof d.id === 'string' ? d.id.trim() : ''
          if (!dId || defectIds.has(dId)) {
            errors.push(
              `[evals/suites/${slug}.json] visualDefects entry has missing or duplicate id "${dId}"`,
            )
          } else {
            defectIds.add(dId)
          }
          if (typeof d.label !== 'string' || !d.label.trim()) {
            errors.push(`[evals/suites/${slug}.json] visualDefects "${dId}" missing label`)
          }
          if (typeof d.description !== 'string' || !d.description.trim()) {
            errors.push(`[evals/suites/${slug}.json] visualDefects "${dId}" missing description`)
          }
        }
      }

      const cases = suite.cases
      if (!Array.isArray(cases) || cases.length === 0) {
        errors.push(`[evals/suites/${slug}.json] cases must be a non-empty array`)
        continue
      }

      const caseIds = new Set<string>()
      for (const item of cases) {
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
          errors.push(`[evals/suites/${slug}.json] cases entries must be objects`)
          continue
        }
        const c = item as Record<string, unknown>
        const cId = typeof c.id === 'string' ? c.id.trim() : ''
        if (!KEBAB_CASE_RE.test(cId)) {
          errors.push(`[evals/suites/${slug}.json] case.id "${cId}" must be kebab-case`)
        } else if (caseIds.has(cId)) {
          errors.push(`[evals/suites/${slug}.json] Duplicate case.id "${cId}"`)
        } else {
          caseIds.add(cId)
        }
        if (typeof c.title !== 'string' || !c.title.trim()) {
          errors.push(`[evals/suites/${slug}.json] case "${cId}" missing title`)
        }
        if (typeof c.userRequest !== 'string' || !c.userRequest.trim()) {
          errors.push(`[evals/suites/${slug}.json] case "${cId}" missing userRequest`)
        }
        if (typeof c.category !== 'string' || !VALID_EVAL_CATEGORIES.has(c.category)) {
          errors.push(
            `[evals/suites/${slug}.json] case "${cId}" invalid category "${String(c.category)}"`,
          )
        }
        if (
          c.expectedMode !== undefined &&
          (typeof c.expectedMode !== 'string' || !VALID_EVAL_MODES.has(c.expectedMode))
        ) {
          errors.push(
            `[evals/suites/${slug}.json] case "${cId}" invalid expectedMode "${String(c.expectedMode)}"`,
          )
        }

        const checks = c.checks
        if (!Array.isArray(checks)) {
          errors.push(`[evals/suites/${slug}.json] case "${cId}" checks must be an array`)
          continue
        }
        for (const chkItem of checks) {
          if (!chkItem || typeof chkItem !== 'object' || Array.isArray(chkItem)) {
            errors.push(`[evals/suites/${slug}.json] case "${cId}" check entry must be an object`)
            continue
          }
          const chk = chkItem as Record<string, unknown>
          const chkId = typeof chk.id === 'string' ? chk.id.trim() : ''
          const chkType = typeof chk.type === 'string' ? chk.type : ''
          const chkPattern = typeof chk.pattern === 'string' ? chk.pattern : ''
          const chkFlags = typeof chk.flags === 'string' ? chk.flags : 'i'
          if (!chkId) {
            errors.push(`[evals/suites/${slug}.json] case "${cId}" check missing id`)
          }
          if (typeof chk.label !== 'string' || !chk.label.trim()) {
            errors.push(`[evals/suites/${slug}.json] case "${cId}" check "${chkId}" missing label`)
          }
          if (!VALID_EVAL_CHECK_TYPES.has(chkType)) {
            errors.push(
              `[evals/suites/${slug}.json] case "${cId}" check "${chkId}" invalid type "${chkType}"`,
            )
          }
          if (!chkPattern) {
            errors.push(
              `[evals/suites/${slug}.json] case "${cId}" check "${chkId}" missing pattern`,
            )
          } else {
            try {
              new RegExp(chkPattern, chkFlags)
            } catch (err) {
              errors.push(
                `[evals/suites/${slug}.json] case "${cId}" check "${chkId}" invalid regex: ${(err as Error).message}`,
              )
            }
          }
        }
      }
    }
    console.log(
      `[validate-skills] Verified eval benchmark suites for ${skillNames.length} skill(s).`,
    )
  }

  if (errors.length > 0) {
    console.error(`\n[validate-skills] FAILED with ${errors.length} error(s):`)
    for (const err of errors) {
      console.error(`  - ${err}`)
    }
    process.exitCode = 1
    return
  }

  console.log('\n[validate-skills] All checks passed.')
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runValidation()
}
