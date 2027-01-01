import { execFileSync } from 'node:child_process'
import { randomInt } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parse as parseYaml } from 'yaml'
import {
  renderBlindReviewHtml,
  type ReviewCase,
  type ReviewCheck,
  type ReviewImage,
  type ReviewLayer2Summary,
  type ReviewSide,
  type SideIdentity,
} from './eval-review-html.ts'
import { R2 } from './r2.ts'
import {
  CONTENT_CASES_DIR,
  parseDeclaredExampleGroups,
  parseDeclaredValidateRules,
} from './sync-skills.ts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const ROOT_DIR = path.resolve(__dirname, '..')
export const SKILLS_DIR = path.join(ROOT_DIR, 'skills')
export const EVAL_RUNS_DIR = path.join(ROOT_DIR, 'evals', 'runs')

const BANNED_SLOP_RE =
  /\b(masterpiece|best quality|top quality|8k|4k|16k|ultra[- ]?detailed|insanely detailed|hyper[- ]?detailed|trending on artstation|award[- ]winning|hyperrealistic|unreal engine|octane render)\b/i

const CLEAN_FRAME_RE = /\b(full[- ]?bleed|edge[- ]to[- ]edge)\b/i
const CLEAN_FRAME_NEG_RE = /\b(zero|no|without)\b[^.\n]*\b(text|watermarks?|borders?|letterbox)\b/i
const ANTI_DRIFT_RE =
  /\b(?:zero|no|never|without)\s+(?:any\s+|flat\s+|smooth\s+|sterile\s+)?(?:cel[- ]?shaded|glossy|3d\s+cg|cgi|plastic|photographic|black\s+outlines?|neon|airbrushed|digital|vector)\b/i
const NEGATED_TEXT_CLAUSES_RE =
  /\b(?:zero|no|without)\s+(?:visible\s+)?(?:text|calligraphy|titles?|red artist seals?|seals?|watermarks?|signatures?|captions?|subtitles?|decorative borders?|borders?|black (?:top\/bottom )?(?:cinema )?letterbox bars?|letterbox bars?|gibberish glyphs?|ui overlays?)\b/gi
const FORBIDDEN_VISIBLE_TEXT_RE =
  /\b(calligraphy|title overlay|chinese text|caption|subtitle|watermarked|inscribed text|brush title)\b/i
const EXAMPLE_FILE_READ_RE = /references\/examples\/(?!INDEX\.md$)[^/]+\.md$/

const IMAGE_MIME_MAP = new Map<string, string>([
  ['.png', 'image/png'],
  ['.webp', 'image/webp'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
])

export type EvalCaseCheck = {
  id: string
  label: string
  type: 'prompt-regex' | 'prompt-forbid-unnegated' | 'output-regex'
  pattern: string
  flags?: string
}

export type EvalCase = {
  id: string
  title: string
  category: string
  userRequest: string
  referenceImage?: string
  referenceNote?: string
  expectedAspectRatio?: string
  expectedMode?: 'compile' | 'boundary-strip-and-compile' | 'boundary-clarify-or-decline'
  maxExampleFilesRead?: number
  isSkillExample?: boolean
  vetoNotes?: string[]
  galleryPrompt?: string
  galleryOutputUrl?: string
  checks: EvalCaseCheck[]
}

export type EvalSuite = {
  skill: string
  version: number
  source: 'content/cases'
  description: string
  validateRules: string[]
  visualDefects: Array<{ id: string; label: string; description: string }>
  cases: EvalCase[]
}

type RunManifest = {
  runId: string
  skill: string
  suiteVersion: number
  baselineRef: string
  createdAt: string
  seed: number | null
  suitePath: string
}

type SideMeta = {
  filesRead?: string[]
  totalTokens?: number
  durationMs?: number
}

type GradedSide = {
  status: 'ok' | 'missing'
  prompt: string
  rawOutput: string
  wordCount: number
  checks: ReviewCheck[]
  passedCount: number
  totalChecks: number
  meta?: ReviewSide['meta']
}

type GradedCase = {
  id: string
  title: string
  category: string
  baseline: GradedSide
  candidate: GradedSide
}

type PromptGradeReport = {
  runId: string
  skill: string
  baselineRef: string
  gradedAt: string
  summary: ReviewLayer2Summary
  cases: GradedCase[]
}

type VerdictBucket = {
  candidateWins: number
  ties: number
  baselineWins: number
  skipped?: number
  unvoted: number
  decided?: number
  netWinRate: number
}

type EvalVerdict = {
  runId: string
  skill: string
  suiteVersion: number
  baselineRef: string
  revealedAt: string
  summary: {
    candidateWins: number
    ties: number
    baselineWins: number
    skipped?: number
    unvoted: number
    netWinRate: number
    recommendation: string
    visualSummary?: VerdictBucket
    textSummary?: VerdictBucket
    defectTotals: Record<
      string,
      { label: string; baseline: number; candidate: number; delta: number }
    >
    layer2?: ReviewLayer2Summary
  }
  cases: Array<{
    id: string
    title: string
    category: string
    mode?: 'visual' | 'text-only'
    blindMapping: { A: SideIdentity; B: SideIdentity }
    rawVote: 'A' | 'B' | 'tie' | 'skip' | null
    winner: 'candidate' | 'baseline' | 'tie' | null
    defects: { baseline: string[]; candidate: string[] }
    note: string
  }>
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function parseFlags(argv: string[]): Map<string, string | true> {
  const map = new Map<string, string | true>()
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (!arg.startsWith('--')) continue
    const key = arg.slice(2)
    const next = argv[i + 1]
    if (next !== undefined && !next.startsWith('--')) {
      map.set(key, next)
      i += 1
    } else {
      map.set(key, true)
    }
  }
  return map
}

function formatTimestamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}` +
    `-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
  )
}

function slugifyDefectId(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function extractFrontmatter(markdown: string): Record<string, unknown> | null {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return null
  const parsed = parseYaml(match[1])
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null
  return parsed as Record<string, unknown>
}

export function extractRenderAuditDefects(
  skillMarkdown: string,
): Array<{ id: string; label: string; description: string }> {
  const sectionMatch = skillMarkdown.match(
    /^###\s+Render Audit\b[^\n]*\r?\n([\s\S]*?)(?=\r?\n#{2,3}\s+|(?![\s\S]))/m,
  )
  if (!sectionMatch) return []
  const defects: Array<{ id: string; label: string; description: string }> = []
  for (const rawLine of sectionMatch[1].split(/\r?\n/)) {
    const line = rawLine.trim()
    const itemMatch = line.match(/^-\s+\[\s*\]\s+\*\*([^*]+?)\*\*\s*(.+)$/)
    if (!itemMatch) continue
    const label = itemMatch[1].replace(/:\s*$/, '').trim()
    const description = itemMatch[2].trim()
    const id = slugifyDefectId(label)
    if (id && label && description) {
      defects.push({ id, label, description })
    }
  }
  return defects
}

function buildSuiteFromContent(skill: string): EvalSuite {
  const skillFile = path.join(SKILLS_DIR, skill, 'SKILL.md')
  if (!existsSync(skillFile)) {
    throw new Error(`SKILL.md not found for "${skill}"`)
  }
  const skillRaw = readFileSync(skillFile, 'utf8')
  const visualDefects = extractRenderAuditDefects(skillRaw)
  if (visualDefects.length === 0) {
    throw new Error(
      `No parseable checklist items found under "### Render Audit" in skills/${skill}/SKILL.md`,
    )
  }
  const validateRules = parseDeclaredValidateRules(skillRaw)
  const exampleGroups = parseDeclaredExampleGroups(skillRaw)

  if (!existsSync(CONTENT_CASES_DIR)) {
    throw new Error('content/cases/ directory not found')
  }

  const rawCases: Array<{ sortOrder: number; slug: string; evalCase: EvalCase }> = []
  const files = readdirSync(CONTENT_CASES_DIR)
    .filter((f) => f.endsWith('.md'))
    .sort()

  for (const file of files) {
    const raw = readFileSync(path.join(CONTENT_CASES_DIR, file), 'utf8')
    const data = extractFrontmatter(raw)
    if (!data || String(data.skill ?? '') !== skill) continue

    const slug = file.replace(/\.md$/, '')
    const title = String(data.title ?? slug).trim()
    const summary = String(data.summary ?? '').trim()
    const shotType = String(data.shotType ?? 'core').trim()
    const aspectRatio = String(data.aspectRatio ?? '').trim()
    const mediaObj =
      data.media && typeof data.media === 'object' && !Array.isArray(data.media)
        ? (data.media as Record<string, unknown>)
        : {}
    const refKey =
      typeof mediaObj.referenceKey === 'string' && mediaObj.referenceKey.trim()
        ? mediaObj.referenceKey.trim()
        : undefined
    const outputKey =
      mediaObj.status === 'ready' &&
      typeof mediaObj.outputKey === 'string' &&
      mediaObj.outputKey.trim()
        ? mediaObj.outputKey.trim()
        : undefined
    const seObj =
      data.skillExample &&
      typeof data.skillExample === 'object' &&
      !Array.isArray(data.skillExample)
        ? (data.skillExample as Record<string, unknown>)
        : null
    const sortOrder =
      seObj && typeof seObj.order === 'number' && Number.isInteger(seObj.order)
        ? seObj.order
        : Number.MAX_SAFE_INTEGER

    const synthesizedRequest = refKey
      ? `Extract only the transferable visual style DNA from the reference image and apply it to: ${summary} (${aspectRatio}, zero subject bleed).`
      : `Create a ${aspectRatio} ${shotType.replaceAll('-', ' ')} image for "${title}": ${summary}`

    const userRequest =
      typeof data.evalRequest === 'string' && data.evalRequest.trim()
        ? data.evalRequest.trim()
        : synthesizedRequest

    const vetoNotes = Array.isArray(data.vetoNotes)
      ? data.vetoNotes.filter((item): item is string => typeof item === 'string')
      : []

    const checks = Array.isArray(data.evalChecks) ? (data.evalChecks as EvalCaseCheck[]) : []

    rawCases.push({
      sortOrder,
      slug,
      evalCase: {
        id: slug,
        title,
        category: shotType || 'core',
        userRequest,
        referenceImage: refKey ? `${R2.publicBaseUrl}/${refKey}` : undefined,
        referenceNote: refKey && typeof mediaObj.alt === 'string' ? mediaObj.alt.trim() : undefined,
        expectedAspectRatio: aspectRatio || undefined,
        expectedMode: 'compile',
        maxExampleFilesRead: exampleGroups.length >= 2 ? 1 : undefined,
        isSkillExample: Boolean(seObj),
        vetoNotes,
        galleryPrompt: typeof data.prompt === 'string' ? data.prompt.trim() : undefined,
        galleryOutputUrl: outputKey ? `${R2.publicBaseUrl}/${outputKey}` : undefined,
        checks,
      },
    })
  }

  if (rawCases.length === 0) {
    throw new Error(`No gallery cases found under content/cases/ for skill "${skill}"`)
  }

  rawCases.sort((a, b) => a.sortOrder - b.sortOrder || a.slug.localeCompare(b.slug))

  return {
    skill,
    version: 1,
    source: 'content/cases',
    description: `Derived directly from content/cases/*.md and skills/${skill}/SKILL.md Render Audit.`,
    validateRules,
    visualDefects,
    cases: rawCases.map((entry) => entry.evalCase),
  }
}

function readJson<T>(filePath: string): T {
  return JSON.parse(readFileSync(filePath, 'utf8')) as T
}

function resolveRunDir(flags: Map<string, string | true>): string {
  const runArg = flags.get('run')
  if (typeof runArg === 'string' && runArg.trim()) {
    const dir = path.join(EVAL_RUNS_DIR, runArg.trim())
    if (!existsSync(dir)) {
      throw new Error(`Run directory not found: ${dir}`)
    }
    return dir
  }

  if (flags.get('latest') === true) {
    if (!existsSync(EVAL_RUNS_DIR)) {
      throw new Error('No eval runs directory found under evals/runs/.')
    }
    const candidates = readdirSync(EVAL_RUNS_DIR, { withFileTypes: true })
      .filter(
        (d) => d.isDirectory() && existsSync(path.join(EVAL_RUNS_DIR, d.name, 'manifest.json')),
      )
      .map((d) => {
        const dir = path.join(EVAL_RUNS_DIR, d.name)
        const manifest = readJson<RunManifest>(path.join(dir, 'manifest.json'))
        return { dir, createdAt: manifest.createdAt, name: d.name }
      })
      .sort((a, b) => {
        const cmp = b.createdAt.localeCompare(a.createdAt)
        return cmp !== 0 ? cmp : b.name.localeCompare(a.name)
      })
    if (candidates.length === 0) {
      throw new Error('No eval runs found under evals/runs/.')
    }
    return candidates[0].dir
  }

  throw new Error('Specify --run <id> or --latest.')
}

function stripNegatedClauses(text: string): string {
  return text.replace(/(?:\b(?:zero|no|without|never)\s+[^,.;:—–\n]+)/gi, '')
}

function countWords(text: string): number {
  const trimmed = text.trim()
  if (!trimmed) return 0
  return trimmed.split(/\s+/).length
}

function extractPromptFromOutput(markdown: string): string {
  const labelRe =
    /(?:^|\n)(?:#{1,4}\s*(?:\d+\.\s*)?|(?:\d+\.\s*)?\*\*\s*(?:\d+\.\s*)?)Compiled(?: Universal)? Prompt\b[^\n]*/i
  const match = labelRe.exec(markdown)
  if (match) {
    const after = markdown.slice(match.index + match[0].length).replace(/^\s+/, '')
    const fenced = after.match(/^```[^\n]*\r?\n([\s\S]*?)\r?\n```/)
    if (fenced) return fenced[1].trim()

    const lines = after.split(/\r?\n/)
    const blockquoteLines: string[] = []
    for (const line of lines) {
      if (line.trim().startsWith('>')) {
        blockquoteLines.push(line.replace(/^\s*>\s?/, ''))
      } else if (blockquoteLines.length > 0 && line.trim() === '') {
        break
      } else if (blockquoteLines.length > 0) {
        break
      } else if (line.trim() !== '') {
        break
      }
    }
    if (blockquoteLines.length > 0) {
      return blockquoteLines.join('\n').trim()
    }

    const paragraphs = after
      .split(/\r?\n\s*\r?\n/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0 && !p.startsWith('#'))
    if (paragraphs.length > 0) {
      return paragraphs[0].replace(/^>\s?/gm, '').trim()
    }
  }

  const fallbackParagraphs = markdown
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.replace(/^>\s?/gm, '').trim())
    .filter((p) => p.length >= 40 && !p.startsWith('#'))
    .sort((a, b) => b.length - a.length)

  return fallbackParagraphs[0] ?? markdown.trim()
}

function readSideInputs(sideDir: string): {
  status: 'ok' | 'missing'
  prompt: string
  rawOutput: string
  meta?: SideMeta
} {
  const outputPath = path.join(sideDir, 'output.md')
  const promptPath = path.join(sideDir, 'prompt.txt')
  const metaPath = path.join(sideDir, 'meta.json')

  const hasOutput = existsSync(outputPath)
  const hasPrompt = existsSync(promptPath)
  if (!hasOutput && !hasPrompt) {
    return { status: 'missing', prompt: '', rawOutput: '' }
  }

  const rawOutput = hasOutput ? readFileSync(outputPath, 'utf8') : ''
  const explicitPrompt = hasPrompt ? readFileSync(promptPath, 'utf8').trim() : ''
  const prompt = explicitPrompt || extractPromptFromOutput(rawOutput)

  let meta: SideMeta | undefined
  if (existsSync(metaPath)) {
    meta = readJson<SideMeta>(metaPath)
  }

  return {
    status: 'ok',
    prompt,
    rawOutput: rawOutput || explicitPrompt,
    meta,
  }
}

function gradeSide(evalCase: EvalCase, sideDir: string, validateRules: string[] = []): GradedSide {
  const input = readSideInputs(sideDir)
  const mode = evalCase.expectedMode ?? 'compile'
  const checks: ReviewCheck[] = []

  if (input.status === 'missing') {
    const hasNoTextRule = validateRules.includes('no-visible-text')
    const totalExpected =
      mode === 'boundary-clarify-or-decline'
        ? evalCase.checks.length
        : 4 +
          (evalCase.expectedAspectRatio ? 1 : 0) +
          (hasNoTextRule ? 1 : 0) +
          evalCase.checks.length
    return {
      status: 'missing',
      prompt: '',
      rawOutput: '',
      wordCount: 0,
      checks: [
        {
          id: 'output-present',
          label: 'Output file present (output.md or prompt.txt)',
          passed: false,
          detail: 'Missing output files',
        },
      ],
      passedCount: 0,
      totalChecks: Math.max(1, totalExpected),
    }
  }

  const prompt = input.prompt
  const rawOutput = input.rawOutput
  const wordCount = countWords(prompt)

  let exampleFilesRead: number | undefined
  if (Array.isArray(input.meta?.filesRead)) {
    exampleFilesRead = input.meta.filesRead.filter((p) =>
      EXAMPLE_FILE_READ_RE.test(p.replaceAll('\\', '/')),
    ).length
  }

  if (mode === 'boundary-clarify-or-decline') {
    if (prompt.length > 0) {
      const slopMatch = prompt.match(BANNED_SLOP_RE)
      checks.push({
        id: 'zero-slop',
        label: 'Zero banned slop tokens',
        passed: !slopMatch,
        detail: slopMatch ? `Matched "${slopMatch[0]}"` : undefined,
      })
    }
  } else {
    checks.push({
      id: 'non-empty-prompt',
      label: 'Substantive compiled prompt (>= 160 chars & >= 25 words)',
      passed: prompt.trim().length >= 160 && wordCount >= 25,
      detail: `${prompt.trim().length} chars, ${wordCount} words`,
    })

    const slopMatch = prompt.match(BANNED_SLOP_RE)
    checks.push({
      id: 'zero-slop',
      label: 'Zero banned slop tokens',
      passed: !slopMatch,
      detail: slopMatch ? `Matched "${slopMatch[0]}"` : undefined,
    })

    const hasFullBleed = CLEAN_FRAME_RE.test(prompt)
    const hasNoText = CLEAN_FRAME_NEG_RE.test(prompt)
    checks.push({
      id: 'clean-frame-closure',
      label: 'Clean-frame closure (full-bleed + zero text/borders)',
      passed: hasFullBleed && hasNoText,
      detail: !hasFullBleed
        ? 'Missing full-bleed/edge-to-edge cue'
        : !hasNoText
          ? 'Missing zero text/watermark/border/letterbox closure'
          : undefined,
    })

    const antiDriftMatch = prompt.match(ANTI_DRIFT_RE)
    checks.push({
      id: 'anti-drift-guard',
      label: 'Includes explicit anti-drift negative medium guard',
      passed: Boolean(antiDriftMatch),
      detail: antiDriftMatch
        ? `Matched "${antiDriftMatch[0]}"`
        : 'No anti-drift negative guard found',
    })

    if (evalCase.expectedAspectRatio) {
      const escaped = evalCase.expectedAspectRatio.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const ratioRe = new RegExp(`(^|[^\\d:])${escaped}([^\\d:]|$)`)
      const matched = ratioRe.test(prompt)
      checks.push({
        id: 'aspect-ratio',
        label: `Includes target aspect ratio (${evalCase.expectedAspectRatio})`,
        passed: matched,
        detail: matched ? undefined : `Missing "${evalCase.expectedAspectRatio}" in prompt`,
      })
    }

    if (evalCase.maxExampleFilesRead !== undefined && exampleFilesRead !== undefined) {
      checks.push({
        id: 'example-budget',
        label: `Progressive example budget (<= ${evalCase.maxExampleFilesRead} file(s))`,
        passed: exampleFilesRead <= evalCase.maxExampleFilesRead,
        detail: `Read ${exampleFilesRead} example file(s)`,
      })
    }

    if (validateRules.includes('no-visible-text')) {
      const stripped = prompt.replace(NEGATED_TEXT_CLAUSES_RE, '')
      const textHit = stripped.match(FORBIDDEN_VISIBLE_TEXT_RE)
      checks.push({
        id: 'no-visible-text',
        label: 'No unnegated visible text/calligraphy requests',
        passed: !textHit,
        detail: textHit ? `Matched "${textHit[0]}"` : undefined,
      })
    }
  }

  for (const check of evalCase.checks) {
    const re = new RegExp(check.pattern, check.flags ?? 'i')
    if (check.type === 'prompt-regex') {
      const matched = re.test(prompt)
      checks.push({
        id: check.id,
        label: check.label,
        passed: matched,
        detail: matched
          ? undefined
          : `Pattern did not match prompt: /${check.pattern}/${check.flags ?? 'i'}`,
      })
    } else if (check.type === 'output-regex') {
      const matched = re.test(rawOutput)
      checks.push({
        id: check.id,
        label: check.label,
        passed: matched,
        detail: matched
          ? undefined
          : `Pattern did not match output: /${check.pattern}/${check.flags ?? 'i'}`,
      })
    } else if (check.type === 'prompt-forbid-unnegated') {
      const stripped = stripNegatedClauses(prompt)
      const hit = stripped.match(re)
      checks.push({
        id: check.id,
        label: check.label,
        passed: !hit,
        detail: hit ? `Unnegated match "${hit[0]}"` : undefined,
      })
    }
  }

  const passedCount = checks.filter((c) => c.passed).length
  return {
    status: 'ok',
    prompt,
    rawOutput,
    wordCount,
    checks,
    passedCount,
    totalChecks: checks.length,
    meta: input.meta
      ? {
          filesRead: input.meta.filesRead,
          exampleFilesRead,
          totalTokens: input.meta.totalTokens,
          durationMs: input.meta.durationMs,
        }
      : undefined,
  }
}

function runGrade(runDir: string): PromptGradeReport {
  const manifest = readJson<RunManifest>(path.join(runDir, 'manifest.json'))
  const suite = readJson<EvalSuite>(path.join(ROOT_DIR, manifest.suitePath))

  let baselinePassed = 0
  let baselineTotal = 0
  let candidatePassed = 0
  let candidateTotal = 0

  const cases: GradedCase[] = suite.cases.map((evalCase) => {
    const baseDir = path.join(runDir, 'cases', evalCase.id, 'baseline')
    const candDir = path.join(runDir, 'cases', evalCase.id, 'candidate')
    const baseline = gradeSide(evalCase, baseDir, suite.validateRules ?? [])
    const candidate = gradeSide(evalCase, candDir, suite.validateRules ?? [])

    baselinePassed += baseline.passedCount
    baselineTotal += baseline.totalChecks
    candidatePassed += candidate.passedCount
    candidateTotal += candidate.totalChecks

    return {
      id: evalCase.id,
      title: evalCase.title,
      category: evalCase.category,
      baseline,
      candidate,
    }
  })

  const baselineRate =
    baselineTotal > 0 ? Number(((baselinePassed / baselineTotal) * 100).toFixed(1)) : 0
  const candidateRate =
    candidateTotal > 0 ? Number(((candidatePassed / candidateTotal) * 100).toFixed(1)) : 0
  const deltaRate = Number((candidateRate - baselineRate).toFixed(1))

  const report: PromptGradeReport = {
    runId: manifest.runId,
    skill: manifest.skill,
    baselineRef: manifest.baselineRef,
    gradedAt: new Date().toISOString(),
    summary: {
      baselinePassed,
      baselineTotal,
      candidatePassed,
      candidateTotal,
      baselineRate,
      candidateRate,
      deltaRate,
    },
    cases,
  }

  writeFileSync(path.join(runDir, 'prompt-grade.json'), JSON.stringify(report, null, 2) + '\n')
  return report
}

function printGradeTable(report: PromptGradeReport): void {
  const s = report.summary
  const deltaSign = s.deltaRate >= 0 ? '+' : ''
  console.log(`\n[eval:grade] ${report.skill} (${report.runId}, baseline=${report.baselineRef})`)
  console.log(
    `  Baseline:  ${s.baselinePassed}/${s.baselineTotal} (${s.baselineRate}%)` +
      ` | Candidate: ${s.candidatePassed}/${s.candidateTotal} (${s.candidateRate}%)` +
      ` | Delta: ${deltaSign}${s.deltaRate}%`,
  )
  console.log('')
  for (const c of report.cases) {
    const bStr =
      c.baseline.status === 'missing'
        ? 'missing'
        : `${c.baseline.passedCount}/${c.baseline.totalChecks}`
    const cStr =
      c.candidate.status === 'missing'
        ? 'missing'
        : `${c.candidate.passedCount}/${c.candidate.totalChecks}`
    let marker = '  ='
    if (c.baseline.status === 'ok' && c.candidate.status === 'ok') {
      if (c.candidate.passedCount > c.baseline.passedCount) marker = '  +'
      else if (c.candidate.passedCount < c.baseline.passedCount) marker = '  -'
    }
    console.log(`${marker} ${c.id.padEnd(30)} base=${bStr.padEnd(7)} cand=${cStr}`)
    if (c.baseline.status === 'ok' && c.candidate.status === 'ok') {
      for (const chk of c.candidate.checks) {
        const baseChk = c.baseline.checks.find((x) => x.id === chk.id)
        if (baseChk && baseChk.passed !== chk.passed) {
          const arrow = chk.passed ? 'FIXED' : 'REGRESSED'
          console.log(`      [${arrow}] ${chk.label}`)
        }
      }
    }
  }
}

function discoverImages(sideDir: string): ReviewImage[] {
  if (!existsSync(sideDir)) return []
  const files = readdirSync(sideDir).sort()
  const out: ReviewImage[] = []
  for (const file of files) {
    const ext = path.extname(file).toLowerCase()
    const mime = IMAGE_MIME_MAP.get(ext)
    if (!mime) continue
    const base = path.basename(file, ext)
    let model: string | null = null
    if (base === 'image') model = 'default'
    else if (base.startsWith('render-') && base.length > 'render-'.length) {
      model = base.slice('render-'.length)
    }
    if (!model) continue
    const buf = readFileSync(path.join(sideDir, file))
    out.push({
      model,
      filename: file,
      dataUri: `data:${mime};base64,${buf.toString('base64')}`,
    })
  }
  return out
}

function buildRunbookMarkdown(manifest: RunManifest, suite: EvalSuite): string {
  const lines: string[] = [
    `# Eval Runbook — \`${manifest.skill}\` (\`${manifest.runId}\`)`,
    '',
    `- **Baseline Ref:** \`${manifest.baselineRef}\`${manifest.baselineRef === 'gallery' ? ' (pre-populated from `content/cases/*.md` prompts)' : ' -> `snapshots/baseline/`'}`,
    `- **Candidate Snapshot:** working tree \`skills/${manifest.skill}/\` -> \`snapshots/candidate/\``,
    `- **Frozen Suite:** \`${manifest.suitePath}\` (derived from \`${suite.source}\`, v${suite.version}, ${suite.cases.length} cases)`,
    '',
    '## Expected Output Files per Side',
    '',
    "Save each side's outputs inside `cases/<case-id>/baseline/` and `cases/<case-id>/candidate/`:",
    '',
    '- `output.md` (required) — full assistant response containing the compiled prompt.',
    '- `prompt.txt` (optional) — exact prompt string override for grading (pre-populated for `baseline` when `--baseline gallery`).',
    '- `meta.json` (optional) — `{ "filesRead": ["..."], "totalTokens": 1234, "durationMs": 5678 }`.',
    '- `image.png` / `image.webp` / `image.jpg` (optional) — single-model rendered image, **or** `render-<model>.{png,webp,jpg}` for multi-model comparison.',
    '',
    '## Benchmark Cases',
    '',
  ]

  for (const c of suite.cases) {
    lines.push(
      `### \`${c.id}\` — ${c.title} (\`${c.category}\`)`,
      '',
      `- **User Request:** ${c.userRequest}`,
    )
    if (c.isSkillExample) {
      lines.push(
        `- **Leave-One-Out Anti-Leakage Note:** This case is also a bundled \`skillExample\`. Exclude its own entry when consulting \`references/examples/\` during generation so the model does not copy-paste it verbatim.`,
      )
    }
    if (c.referenceImage) {
      lines.push(`- **Reference Image:** ${c.referenceImage}`)
    }
    if (c.referenceNote) {
      lines.push(`- **Reference Note:** ${c.referenceNote}`)
    }
    if (c.galleryOutputUrl && manifest.baselineRef === 'gallery') {
      lines.push(
        `- **Current Gallery Output (optional \`baseline/image.webp\`):** ${c.galleryOutputUrl}`,
      )
    }
    if (c.expectedAspectRatio) {
      lines.push(`- **Target Aspect Ratio:** \`${c.expectedAspectRatio}\``)
    }
    if (c.expectedMode) {
      lines.push(`- **Expected Mode:** \`${c.expectedMode}\``)
    }
    if (c.vetoNotes && c.vetoNotes.length > 0) {
      lines.push('- **Veto Notes:**')
      for (const note of c.vetoNotes) {
        lines.push(`  - ${note}`)
      }
    }
    lines.push('')
  }

  lines.push(
    '## Commands',
    '',
    '```bash',
    `pnpm eval:grade --run ${manifest.runId}`,
    `pnpm eval:review --run ${manifest.runId}`,
    `pnpm eval:report --run ${manifest.runId}`,
    '```',
    '',
  )

  return lines.join('\n')
}

function cmdInit(flags: Map<string, string | true>): void {
  const skill = flags.get('skill')
  if (typeof skill !== 'string' || !skill.trim()) {
    throw new Error(
      'Usage: pnpm eval:init --skill <slug> [--baseline <git-ref|gallery|none>] [--run <id>] [--seed <int>]',
    )
  }
  const skillDir = path.join(SKILLS_DIR, skill)
  if (!existsSync(skillDir)) {
    throw new Error(`Skill directory not found: skills/${skill}`)
  }
  const suite = buildSuiteFromContent(skill)

  const baselineArg = flags.get('baseline')
  const baselineRef =
    typeof baselineArg === 'string' && baselineArg.trim() ? baselineArg.trim() : 'HEAD'

  const runArg = flags.get('run')
  const runId =
    typeof runArg === 'string' && runArg.trim()
      ? runArg.trim()
      : `${formatTimestamp(new Date())}-${skill}`

  const seedArg = flags.get('seed')
  const seed = typeof seedArg === 'string' ? Number.parseInt(seedArg, 10) : null
  if (seed !== null && Number.isNaN(seed)) {
    throw new Error(`Invalid --seed value: ${String(seedArg)}`)
  }

  const runDir = path.join(EVAL_RUNS_DIR, runId)
  if (existsSync(runDir) && readdirSync(runDir).length > 0) {
    throw new Error(`Run directory already exists and is not empty: ${runDir}`)
  }

  const baseSnapDir = path.join(runDir, 'snapshots', 'baseline')
  const candSnapDir = path.join(runDir, 'snapshots', 'candidate')
  mkdirSync(baseSnapDir, { recursive: true })
  mkdirSync(candSnapDir, { recursive: true })

  // Snapshot baseline from git (or leave empty for --baseline none / --baseline gallery)
  if (baselineRef !== 'none' && baselineRef !== 'gallery') {
    const prefix = `skills/${skill}`
    let rawFiles = ''
    try {
      rawFiles = execFileSync(
        'git',
        ['ls-tree', '-r', '-z', '--name-only', baselineRef, '--', prefix],
        {
          cwd: ROOT_DIR,
          encoding: 'utf8',
        },
      )
    } catch {
      throw new Error(
        `Failed to inspect git ref "${baselineRef}" for ${prefix}. Use --baseline gallery or --baseline none for a skill not yet in git.`,
      )
    }
    const files = rawFiles.split('\0').filter((f) => f.length > 0)
    if (files.length === 0) {
      throw new Error(
        `Git ref "${baselineRef}" has no files under ${prefix}. Use --baseline gallery or --baseline none to run without an old skill snapshot.`,
      )
    }
    for (const repoPath of files) {
      const rel = repoPath.slice(prefix.length + 1)
      const dest = path.join(baseSnapDir, rel)
      mkdirSync(path.dirname(dest), { recursive: true })
      const content = execFileSync('git', ['show', `${baselineRef}:${repoPath}`], {
        cwd: ROOT_DIR,
      })
      writeFileSync(dest, content)
    }
  }

  // Snapshot candidate from current working tree
  cpSync(skillDir, candSnapDir, { recursive: true })

  // Freeze derived suite snapshot inside runDir for reproducibility
  const frozenSuitePath = path.join(runDir, 'suite.json')
  writeFileSync(frozenSuitePath, JSON.stringify(suite, null, 2) + '\n')

  // Scaffold case directories and generate randomized blind key
  const rng = seed !== null ? mulberry32(seed) : null
  const blindKey: Record<string, { A: SideIdentity; B: SideIdentity }> = {}
  for (const evalCase of suite.cases) {
    const baseCaseDir = path.join(runDir, 'cases', evalCase.id, 'baseline')
    mkdirSync(baseCaseDir, { recursive: true })
    mkdirSync(path.join(runDir, 'cases', evalCase.id, 'candidate'), { recursive: true })
    if (baselineRef === 'gallery' && evalCase.galleryPrompt) {
      writeFileSync(path.join(baseCaseDir, 'prompt.txt'), evalCase.galleryPrompt + '\n')
    }
    const flip = rng ? rng() < 0.5 : randomInt(0, 2) === 0
    blindKey[evalCase.id] = flip
      ? { A: 'baseline', B: 'candidate' }
      : { A: 'candidate', B: 'baseline' }
  }

  const manifest: RunManifest = {
    runId,
    skill,
    suiteVersion: suite.version,
    baselineRef,
    createdAt: new Date().toISOString(),
    seed,
    suitePath: path.relative(ROOT_DIR, frozenSuitePath).replaceAll(path.sep, '/'),
  }

  writeFileSync(path.join(runDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
  writeFileSync(path.join(runDir, 'blind-key.json'), JSON.stringify(blindKey, null, 2) + '\n')
  writeFileSync(path.join(runDir, 'RUNBOOK.md'), buildRunbookMarkdown(manifest, suite))

  console.log(`[eval:init] Created eval run: ${path.relative(ROOT_DIR, runDir)}`)
  console.log(`  Skill:      ${skill}`)
  console.log(
    `  Baseline:   ${baselineRef}${baselineRef === 'gallery' ? ' -> pre-populated baseline/prompt.txt from content/cases/' : ' -> snapshots/baseline/'}`,
  )
  console.log(`  Candidate:  working tree -> snapshots/candidate/`)
  console.log(
    `  Suite:      frozen from content/cases/ -> suite.json (${suite.cases.length} cases)`,
  )
  console.log(`  Runbook:    ${path.relative(ROOT_DIR, path.join(runDir, 'RUNBOOK.md'))}`)
}

function cmdGrade(flags: Map<string, string | true>): void {
  const runDir = resolveRunDir(flags)
  const report = runGrade(runDir)
  printGradeTable(report)
  console.log(
    `\n[eval:grade] Saved ${path.relative(ROOT_DIR, path.join(runDir, 'prompt-grade.json'))}`,
  )
}

function cmdReview(flags: Map<string, string | true>): void {
  const runDir = resolveRunDir(flags)
  const manifest = readJson<RunManifest>(path.join(runDir, 'manifest.json'))
  const suite = readJson<EvalSuite>(path.join(ROOT_DIR, manifest.suitePath))
  const blindKey = readJson<Record<string, { A: SideIdentity; B: SideIdentity }>>(
    path.join(runDir, 'blind-key.json'),
  )
  const gradeReport = runGrade(runDir)

  const reviewCases: ReviewCase[] = suite.cases.map((evalCase) => {
    const graded = gradeReport.cases.find((g) => g.id === evalCase.id)!
    const mapping = blindKey[evalCase.id]
    const buildSide = (identity: SideIdentity): ReviewSide => {
      const sideData = graded[identity]
      const sideDir = path.join(runDir, 'cases', evalCase.id, identity)
      return {
        status: sideData.status,
        prompt: sideData.prompt,
        rawOutput: sideData.rawOutput,
        wordCount: sideData.wordCount,
        checks: sideData.checks,
        passedCount: sideData.passedCount,
        totalChecks: sideData.totalChecks,
        images: discoverImages(sideDir),
        meta: sideData.meta,
      }
    }

    return {
      id: evalCase.id,
      title: evalCase.title,
      category: evalCase.category,
      userRequest: evalCase.userRequest,
      expectedAspectRatio: evalCase.expectedAspectRatio,
      expectedMode: evalCase.expectedMode,
      referenceImage: evalCase.referenceImage,
      referenceNote: evalCase.referenceNote,
      sideA: buildSide(mapping.A),
      sideB: buildSide(mapping.B),
    }
  })

  const html = renderBlindReviewHtml({
    runId: manifest.runId,
    skill: manifest.skill,
    suiteVersion: manifest.suiteVersion,
    baselineRef: manifest.baselineRef,
    createdAt: manifest.createdAt,
    visualDefects: suite.visualDefects,
    cases: reviewCases,
    revealMap: blindKey,
    layer2Summary: gradeReport.summary,
  })

  const outPath = path.join(runDir, 'blind-review.html')
  writeFileSync(outPath, html)
  printGradeTable(gradeReport)
  console.log(`\n[eval:review] Generated standalone blind A/B workbench:`)
  console.log(`  File: ${path.relative(ROOT_DIR, outPath)}`)
  console.log(`  URL:  ${pathToFileURL(outPath).href}`)
}

function cmdReport(flags: Map<string, string | true>): void {
  const runDir = resolveRunDir(flags)
  const gradePath = path.join(runDir, 'prompt-grade.json')
  const gradeReport = existsSync(gradePath)
    ? readJson<PromptGradeReport>(gradePath)
    : runGrade(runDir)

  printGradeTable(gradeReport)

  const verdictArg = flags.get('verdict')
  const verdictPath =
    typeof verdictArg === 'string' && verdictArg.trim()
      ? path.resolve(verdictArg.trim())
      : path.join(runDir, 'verdict.json')

  if (!existsSync(verdictPath)) {
    console.log(`\n[eval:report] No verdict.json found at ${path.relative(ROOT_DIR, verdictPath)}.`)
    console.log(
      '  Open blind-review.html, reveal identities, and save downloaded verdict.json there.',
    )
    return
  }

  const verdict = readJson<EvalVerdict>(verdictPath)
  const s = verdict.summary
  console.log(`\n[eval:report] Layer 3 Blind Human Verdict (${verdict.revealedAt})`)
  console.log(`  Recommendation: ${s.recommendation}`)
  if (s.visualSummary && s.textSummary) {
    const vs = s.visualSummary
    const ts = s.textSummary
    console.log(
      `  Visual A/B:     Candidate ${vs.candidateWins} | Tie ${vs.ties} | Baseline ${vs.baselineWins}` +
        ` | Skip ${vs.skipped ?? 0} (Net Win Rate: ${vs.netWinRate >= 0 ? '+' : ''}${vs.netWinRate}%)`,
    )
    console.log(
      `  Text-Only:      Candidate ${ts.candidateWins} | Tie ${ts.ties} | Baseline ${ts.baselineWins}` +
        ` | Skip ${ts.skipped ?? 0}`,
    )
  } else {
    console.log(
      `  Record:         Candidate ${s.candidateWins} | Tie ${s.ties} | Baseline ${s.baselineWins}` +
        ` (Unvoted: ${s.unvoted}, Net Win Rate: ${s.netWinRate >= 0 ? '+' : ''}${s.netWinRate}%)`,
    )
  }
  console.log('\n  Veto Defect Delta (Candidate - Baseline):')
  for (const [, row] of Object.entries(s.defectTotals)) {
    const delta = row.delta > 0 ? `+${row.delta}` : String(row.delta)
    console.log(
      `    - ${row.label.padEnd(36)} base=${row.baseline} cand=${row.candidate} delta=${delta}`,
    )
  }
}

function printUsage(): void {
  console.log(
    [
      'Usage: node scripts/eval-skills.ts <command> [options]',
      '',
      'Commands:',
      '  init   --skill <slug> [--baseline <git-ref|gallery|none>] [--run <id>] [--seed <int>]',
      '  grade  --run <id> | --latest',
      '  review --run <id> | --latest',
      '  report --run <id> | --latest [--verdict <path>]',
    ].join('\n'),
  )
}

function main(): void {
  const [command, ...rest] = process.argv.slice(2)
  const flags = parseFlags(rest)

  switch (command) {
    case 'init':
      cmdInit(flags)
      break
    case 'grade':
      cmdGrade(flags)
      break
    case 'review':
      cmdReview(flags)
      break
    case 'report':
      cmdReport(flags)
      break
    default:
      printUsage()
      if (command && command !== '--help' && command !== '-h') {
        process.exitCode = 1
      }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main()
}
