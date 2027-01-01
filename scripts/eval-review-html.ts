export type SideIdentity = 'baseline' | 'candidate'

export type ReviewCheck = {
  id: string
  label: string
  passed: boolean
  detail?: string
}

export type ReviewImage = {
  model: string
  dataUri: string
  filename: string
}

export type ReviewSide = {
  status: 'ok' | 'missing'
  prompt: string
  rawOutput: string
  wordCount: number
  checks: ReviewCheck[]
  passedCount: number
  totalChecks: number
  images: ReviewImage[]
  meta?: {
    filesRead?: string[]
    exampleFilesRead?: number
    totalTokens?: number
    durationMs?: number
  }
}

export type ReviewDefectDef = {
  id: string
  label: string
  description: string
}

export type ReviewCase = {
  id: string
  title: string
  category: string
  userRequest: string
  expectedAspectRatio?: string
  expectedMode?: string
  referenceImage?: string
  referenceNote?: string
  sideA: ReviewSide
  sideB: ReviewSide
}

export type ReviewLayer2Summary = {
  baselinePassed: number
  baselineTotal: number
  candidatePassed: number
  candidateTotal: number
  baselineRate: number
  candidateRate: number
  deltaRate: number
}

export type ReviewPayload = {
  runId: string
  skill: string
  suiteVersion: number
  baselineRef: string
  createdAt: string
  visualDefects: ReviewDefectDef[]
  cases: ReviewCase[]
  revealMap: Record<string, { A: SideIdentity; B: SideIdentity }>
  layer2Summary: ReviewLayer2Summary
}

function serializeSafeJson(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll('<', '\\u003c')
    .replaceAll('\u2028', '\\u2028')
    .replaceAll('\u2029', '\\u2029')
}

export function renderBlindReviewHtml(payload: ReviewPayload): string {
  const safeData = serializeSafeJson(payload)
  const title = `Blind A/B Review — ${payload.skill} (${payload.runId})`

  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <style>
    :root {
      --bg: #f6f6f4;
      --surface: #ffffff;
      --surface-2: #eeeeea;
      --ink: #141413;
      --muted: #5c5c57;
      --line: #d8d8d2;
      --accent: #141413;
      --accent-ink: #f6f6f4;
      --pass-bg: #e7f4ea;
      --pass-ink: #175c2c;
      --fail-bg: #fbe9e7;
      --fail-ink: #8f2318;
      --warn-bg: #f5f0df;
      --warn-ink: #6a5209;
      --shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
      --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, Helvetica, Arial, sans-serif;
    }

    html[data-theme="dark"] {
      --bg: #111110;
      --surface: #1a1a18;
      --surface-2: #242421;
      --ink: #f1f1ed;
      --muted: #a1a199;
      --line: #33332f;
      --accent: #f1f1ed;
      --accent-ink: #111110;
      --pass-bg: #14321e;
      --pass-ink: #7ee09b;
      --fail-bg: #3b1916;
      --fail-ink: #f59b90;
      --warn-bg: #332a10;
      --warn-ink: #edd078;
      --shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
    }

    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: var(--sans);
      background: var(--bg);
      color: var(--ink);
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }
    button, textarea { font-family: inherit; }

    .shell {
      max-width: 1440px;
      margin: 0 auto;
      padding: 20px 24px 56px;
    }

    header.topbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--line);
      margin-bottom: 20px;
    }

    .brand {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }
    .brand h1 {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      letter-spacing: -0.02em;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-family: var(--mono);
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--muted);
    }
    .pill.blind {
      background: var(--accent);
      color: var(--accent-ink);
      border-color: var(--accent);
      font-weight: 600;
      letter-spacing: 0.04em;
    }
    .pill.revealed {
      background: var(--pass-bg);
      color: var(--pass-ink);
      border-color: transparent;
      font-weight: 600;
      letter-spacing: 0.04em;
    }

    .controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 7px 13px;
      border-radius: 999px;
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--ink);
      font-size: 12.5px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
    }
    .btn:hover:not(:disabled) { background: var(--surface-2); }
    .btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .btn.primary {
      background: var(--accent);
      color: var(--accent-ink);
      border-color: var(--accent);
    }
    .btn.primary:hover:not(:disabled) { opacity: 0.88; background: var(--accent); }
    .btn.active {
      background: var(--accent);
      color: var(--accent-ink);
      border-color: var(--accent);
    }
    .btn.small { padding: 4px 10px; font-size: 11.5px; }

    .case-nav {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
    }
    .case-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .case-tab {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--muted);
      font-size: 12px;
      cursor: pointer;
    }
    .case-tab.current {
      border-color: var(--ink);
      color: var(--ink);
      font-weight: 600;
    }
    .case-tab .dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: var(--line);
    }
    .case-tab.voted .dot { background: var(--pass-ink); }
    .case-tab.skipped .dot { background: var(--muted); }

    .mode-banner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 12px;
      margin-bottom: 14px;
      padding: 12px 15px;
      border-radius: 12px;
      border: 1px solid var(--line);
      background: var(--warn-bg);
      color: var(--warn-ink);
      font-size: 13px;
    }
    .mode-banner strong {
      font-family: var(--mono);
      font-size: 11.5px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 18px 20px;
      box-shadow: var(--shadow);
      margin-bottom: 16px;
    }

    .case-header {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 10px;
    }
    .case-header h2 {
      margin: 0;
      font-size: 20px;
      letter-spacing: -0.02em;
      font-weight: 600;
    }
    .request-box {
      background: var(--surface-2);
      border-radius: 10px;
      padding: 12px 14px;
      font-size: 13.5px;
      white-space: pre-wrap;
    }
    .request-label {
      font-family: var(--mono);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--muted);
      margin-bottom: 4px;
    }

    .ref-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 14px;
      margin-top: 12px;
      padding: 10px 12px;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: var(--bg);
    }
    .ref-thumb {
      width: 120px;
      height: 72px;
      object-fit: cover;
      border-radius: 6px;
      border: 1px solid var(--line);
      cursor: zoom-in;
      background: var(--surface-2);
    }
    .ref-meta { flex: 1; min-width: 220px; font-size: 12.5px; color: var(--muted); }
    .ref-meta strong { color: var(--ink); }

    .model-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
      font-size: 12px;
      color: var(--muted);
    }

    .ab-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
      margin-bottom: 16px;
    }
    @media (max-width: 960px) {
      .ab-grid { grid-template-columns: 1fr; }
    }

    .side-panel {
      background: var(--surface);
      border: 1.5px solid var(--line);
      border-radius: 16px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: var(--shadow);
    }
    .side-panel.winner {
      border-color: var(--ink);
    }

    .side-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .side-title {
      font-size: 14px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .identity-badge {
      font-family: var(--mono);
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px solid var(--line);
      background: var(--surface-2);
      color: var(--ink);
      text-transform: uppercase;
    }
    .identity-badge.candidate {
      background: var(--pass-bg);
      color: var(--pass-ink);
      border-color: transparent;
    }
    .identity-badge.baseline {
      background: var(--warn-bg);
      color: var(--warn-ink);
      border-color: transparent;
    }

    .image-stage {
      width: 100%;
      height: 360px;
      border-radius: 10px;
      border: 1px solid var(--line);
      background: var(--surface-2);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      cursor: zoom-in;
      padding: 4px;
    }
    .image-stage img {
      max-width: 100%;
      max-height: 100%;
      width: auto;
      height: auto;
      object-fit: contain;
      border-radius: 6px;
      display: block;
    }
    .image-missing {
      font-family: var(--mono);
      font-size: 12px;
      color: var(--muted);
      padding: 16px;
      text-align: center;
    }

    .prompt-primary {
      background: var(--bg);
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 14px;
      font-size: 13px;
      line-height: 1.6;
      white-space: pre-wrap;
      min-height: 180px;
      max-height: 460px;
      overflow-y: auto;
    }

    .defects-wrap {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .defect-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .chip {
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--muted);
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 11.5px;
      cursor: pointer;
    }
    .chip:hover { color: var(--ink); border-color: var(--ink); }
    .chip.selected {
      background: var(--fail-bg);
      color: var(--fail-ink);
      border-color: var(--fail-ink);
      font-weight: 600;
    }

    .vote-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 12px;
    }
    .vote-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .kbd {
      font-family: var(--mono);
      font-size: 10.5px;
      padding: 1px 5px;
      border-radius: 4px;
      border: 1px solid currentColor;
      opacity: 0.7;
    }

    textarea.notes {
      width: 100%;
      min-height: 68px;
      border-radius: 10px;
      border: 1px solid var(--line);
      background: var(--bg);
      color: var(--ink);
      padding: 10px 12px;
      font-size: 13px;
      resize: vertical;
    }

    details.drawer {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 14px;
      padding: 12px 16px;
      margin-bottom: 16px;
    }
    details.drawer summary {
      cursor: pointer;
      font-size: 13px;
      font-weight: 600;
      list-style: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .drawer-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
      margin-top: 14px;
    }
    @media (max-width: 960px) {
      .drawer-grid { grid-template-columns: 1fr; }
    }
    .check-list {
      list-style: none;
      margin: 8px 0 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .check-item {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      font-size: 12px;
      padding: 5px 8px;
      border-radius: 7px;
      background: var(--bg);
    }
    .check-badge {
      font-family: var(--mono);
      font-size: 10.5px;
      font-weight: 600;
      padding: 1px 6px;
      border-radius: 4px;
      flex-shrink: 0;
    }
    .check-badge.pass { background: var(--pass-bg); color: var(--pass-ink); }
    .check-badge.fail { background: var(--fail-bg); color: var(--fail-ink); }

    .meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      font-family: var(--mono);
      font-size: 11px;
      color: var(--muted);
      margin-top: 6px;
    }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
      margin: 14px 0;
    }
    @media (max-width: 800px) {
      .summary-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    .stat-box {
      background: var(--bg);
      border: 1px solid var(--line);
      border-radius: 12px;
      padding: 12px 14px;
    }
    .stat-label { font-size: 11px; font-family: var(--mono); color: var(--muted); text-transform: uppercase; }
    .stat-value { font-size: 24px; font-weight: 600; letter-spacing: -0.02em; margin-top: 2px; }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12.5px;
      margin-top: 10px;
    }
    th, td {
      text-align: left;
      padding: 8px 10px;
      border-bottom: 1px solid var(--line);
      vertical-align: top;
    }
    th {
      font-family: var(--mono);
      font-size: 11px;
      color: var(--muted);
      text-transform: uppercase;
      font-weight: 600;
    }

    dialog#lightbox {
      width: min(94vw, 1380px);
      max-height: 92vh;
      border: 1px solid var(--line);
      border-radius: 16px;
      background: var(--surface);
      color: var(--ink);
      padding: 14px 16px;
    }
    dialog#lightbox::backdrop {
      background: rgba(0, 0, 0, 0.72);
    }
    .lb-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 10px;
    }
    .lb-stage {
      width: 100%;
      height: min(76vh, 820px);
      background: var(--bg);
      border: 1px solid var(--line);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .lb-stage img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }

    .hidden { display: none !important; }
    .muted { color: var(--muted); }
    .mono { font-family: var(--mono); }
  </style>
</head>
<body>
  <div class="shell">
    <header class="topbar">
      <div class="brand">
        <h1>image-skills Blind A/B</h1>
        <span id="mode-pill" class="pill blind">BLIND MODE</span>
        <span class="pill" id="meta-pill"></span>
      </div>
      <div class="controls">
        <span class="pill" id="progress-pill">0 / 0 voted</span>
        <button class="btn" id="theme-toggle" type="button">Theme</button>
        <button class="btn" id="reset-btn" type="button">Reset</button>
        <button class="btn primary" id="reveal-btn" type="button">Reveal Identities &amp; Tally</button>
      </div>
    </header>

    <section class="case-nav">
      <div class="case-tabs" id="case-tabs"></div>
      <div class="controls">
        <button class="btn small" id="prev-btn" type="button">&larr; Prev</button>
        <button class="btn small" id="next-btn" type="button">Next &rarr;</button>
      </div>
    </section>

    <main id="case-root"></main>
    <section id="verdict-root" class="hidden"></section>
  </div>

  <dialog id="lightbox">
    <div class="lb-head">
      <div class="controls" id="lb-tabs"></div>
      <div class="controls">
        <span class="pill">Flicker: A / B / R &middot; Close: Esc</span>
        <button class="btn small" id="lb-close" type="button">Close</button>
      </div>
    </div>
    <div class="lb-stage">
      <img id="lb-img" alt="Lightbox preview" />
    </div>
  </dialog>

  <script id="eval-data" type="application/json">${safeData}</script>
  <script>
    (() => {
      const data = JSON.parse(document.getElementById('eval-data').textContent);
      const storageKey = 'image-skills:eval:' + data.runId;

      const defaultState = {
        index: 0,
        revealed: false,
        theme: 'light',
        modelByCase: {},
        votes: {},
        defects: {},
        notes: {}
      };

      function loadState() {
        try {
          const raw = localStorage.getItem(storageKey);
          if (!raw) return { ...defaultState };
          const parsed = JSON.parse(raw);
          return { ...defaultState, ...parsed };
        } catch {
          return { ...defaultState };
        }
      }

      const state = loadState();
      function saveState() {
        try {
          localStorage.setItem(storageKey, JSON.stringify(state));
        } catch {}
      }

      document.documentElement.setAttribute('data-theme', state.theme || 'light');
      document.getElementById('meta-pill').textContent =
        data.skill + ' · ' + data.runId + ' · base=' + data.baselineRef;

      function esc(str) {
        return String(str ?? '')
          .replaceAll('&', '&amp;')
          .replaceAll('<', '&lt;')
          .replaceAll('>', '&gt;')
          .replaceAll('"', '&quot;')
          .replaceAll("'", '&#39;');
      }

      function currentCase() {
        return data.cases[Math.max(0, Math.min(state.index, data.cases.length - 1))];
      }

      function getCaseModels(c) {
        const set = new Set();
        for (const img of c.sideA.images || []) set.add(img.model);
        for (const img of c.sideB.images || []) set.add(img.model);
        return [...set];
      }

      function getSelectedModel(c) {
        const models = getCaseModels(c);
        if (models.length === 0) return null;
        const saved = state.modelByCase[c.id];
        return models.includes(saved) ? saved : models[0];
      }

      function getImageForModel(side, model) {
        if (!model) return null;
        return (side.images || []).find((i) => i.model === model) || null;
      }

      function hasAnyImages(c) {
        return getCaseModels(c).length > 0;
      }

      function getDefects(caseId, sideKey) {
        const bucket = state.defects[caseId] || { A: [], B: [] };
        return Array.isArray(bucket[sideKey]) ? bucket[sideKey] : [];
      }

      function toggleDefect(caseId, sideKey, defectId) {
        if (!state.defects[caseId]) state.defects[caseId] = { A: [], B: [] };
        const arr = new Set(state.defects[caseId][sideKey] || []);
        if (arr.has(defectId)) arr.delete(defectId);
        else arr.add(defectId);
        state.defects[caseId][sideKey] = [...arr];
        saveState();
        render();
      }

      function setVote(caseId, winner) {
        state.votes[caseId] = winner;
        saveState();
        render();
      }

      function renderTabs() {
        const tabsEl = document.getElementById('case-tabs');
        tabsEl.innerHTML = data.cases
          .map((c, idx) => {
            const v = state.votes[c.id];
            const cls = ['case-tab'];
            if (idx === state.index) cls.push('current');
            if (v === 'skip') cls.push('skipped');
            else if (v) cls.push('voted');
            return '<button type="button" class="' + cls.join(' ') + '" data-idx="' + idx + '">' +
              '<span class="dot"></span>' +
              '<span>' + (idx + 1) + '. ' + esc(c.title) + '</span>' +
              '</button>';
          })
          .join('');
        tabsEl.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.index = Number(btn.getAttribute('data-idx'));
            saveState();
            render();
          });
        });

        const votedCount = data.cases.filter((c) => Boolean(state.votes[c.id])).length;
        document.getElementById('progress-pill').textContent =
          votedCount + ' / ' + data.cases.length + ' voted';
        document.getElementById('prev-btn').disabled = state.index <= 0;
        document.getElementById('next-btn').disabled = state.index >= data.cases.length - 1;

        const modePill = document.getElementById('mode-pill');
        if (state.revealed) {
          modePill.textContent = 'REVEALED';
          modePill.className = 'pill revealed';
          document.getElementById('reveal-btn').textContent = 'Hide Identities';
        } else {
          modePill.textContent = 'BLIND MODE';
          modePill.className = 'pill blind';
          document.getElementById('reveal-btn').textContent = 'Reveal Identities & Tally';
        }
      }

      function renderSideCard(c, sideKey, sideData, model, imageMode) {
        const vote = state.votes[c.id] || null;
        const isWinner = vote === sideKey;
        const selectedDefects = new Set(getDefects(c.id, sideKey));
        const revealedId = state.revealed ? (data.revealMap[c.id] && data.revealMap[c.id][sideKey]) : null;
        const badgeHtml = revealedId
          ? '<span class="identity-badge ' + esc(revealedId) + '">' + esc(revealedId) + '</span>'
          : '';

        let bodyHtml = '';
        if (imageMode) {
          const img = getImageForModel(sideData, model);
          if (img) {
            bodyHtml =
              '<div class="image-stage" data-open-lb="' + sideKey + '">' +
              '<img src="' + img.dataUri + '" alt="Option ' + sideKey + '" />' +
              '</div>';
          } else {
            bodyHtml =
              '<div class="image-stage"><div class="image-missing">No rendered image for model "' +
              esc(model || 'default') + '"</div></div>';
          }
        } else {
          const isBoundary = c.expectedMode === 'boundary-clarify-or-decline';
          const text = sideData.status === 'missing'
            ? '(Output missing)'
            : (isBoundary
              ? (sideData.rawOutput || sideData.prompt || '(Empty output)')
              : (sideData.prompt || sideData.rawOutput || '(Empty output)'));
          bodyHtml = '<div class="prompt-primary">' + esc(text) + '</div>';
        }

        const defectsHtml = imageMode
          ? '<div class="defects-wrap">' +
              '<div class="request-label">Veto Defects (Option ' + sideKey + ')</div>' +
              '<div class="defect-chips">' +
                data.visualDefects
                  .map((d) => {
                    const active = selectedDefects.has(d.id);
                    return '<button type="button" class="chip ' + (active ? 'selected' : '') +
                      '" title="' + esc(d.description) + '" data-defect="' + esc(d.id) + '" data-side="' + sideKey + '">' +
                      esc(d.label) + '</button>';
                  })
                  .join('') +
              '</div>' +
            '</div>'
          : '';

        return '<article class="side-panel ' + (isWinner ? 'winner' : '') + '">' +
          '<div class="side-head">' +
            '<div class="side-title"><span>Option ' + sideKey + '</span>' + badgeHtml + '</div>' +
            '<div class="mono muted" style="font-size:11px">' +
              (sideData.status === 'missing' ? 'missing' : sideData.wordCount + 'w · ' + sideData.passedCount + '/' + sideData.totalChecks + ' checks') +
            '</div>' +
          '</div>' +
          bodyHtml +
          defectsHtml +
        '</article>';
      }

      function renderDrawerSide(sideKey, sideData) {
        const revealedId = state.revealed ? (data.revealMap[currentCase().id] && data.revealMap[currentCase().id][sideKey]) : null;
        const checksHtml = (sideData.checks || [])
          .map((chk) => {
            const cls = chk.passed ? 'pass' : 'fail';
            return '<li class="check-item">' +
              '<span class="check-badge ' + cls + '">' + (chk.passed ? 'PASS' : 'FAIL') + '</span>' +
              '<div><div>' + esc(chk.label) + '</div>' +
              (chk.detail ? '<div class="muted mono" style="font-size:11px">' + esc(chk.detail) + '</div>' : '') +
              '</div></li>';
          })
          .join('');

        const metaParts = [];
        if (sideData.meta) {
          if (Array.isArray(sideData.meta.filesRead)) metaParts.push('files=' + sideData.meta.filesRead.length);
          if (typeof sideData.meta.exampleFilesRead === 'number') metaParts.push('examples=' + sideData.meta.exampleFilesRead);
          if (typeof sideData.meta.totalTokens === 'number') metaParts.push('tokens=' + sideData.meta.totalTokens);
          if (typeof sideData.meta.durationMs === 'number') metaParts.push('ms=' + sideData.meta.durationMs);
        }

        return '<div>' +
          '<div class="side-head" style="margin-bottom:6px">' +
            '<strong>Option ' + sideKey + (revealedId ? ' (' + esc(revealedId) + ')' : '') + '</strong>' +
            '<span class="mono muted" style="font-size:11px">' + sideData.wordCount + ' words</span>' +
          '</div>' +
          '<div class="request-box" style="font-size:12px;max-height:240px;overflow:auto">' +
            esc(sideData.status === 'missing' ? '(Output missing)' : (sideData.prompt || sideData.rawOutput || '')) +
          '</div>' +
          (metaParts.length ? '<div class="meta-row">' + metaParts.map((m) => '<span>' + esc(m) + '</span>').join('') + '</div>' : '') +
          '<ul class="check-list">' + checksHtml + '</ul>' +
        '</div>';
      }

      function tallyBucket(items) {
        let candidateWins = 0;
        let baselineWins = 0;
        let ties = 0;
        let skipped = 0;
        let unvoted = 0;
        for (const item of items) {
          if (item.winner === 'candidate') candidateWins += 1;
          else if (item.winner === 'baseline') baselineWins += 1;
          else if (item.winner === 'tie') ties += 1;
          else if (item.rawVote === 'skip') skipped += 1;
          else unvoted += 1;
        }
        const decided = candidateWins + baselineWins + ties;
        const netWinRate = decided > 0
          ? Number((((candidateWins - baselineWins) / decided) * 100).toFixed(1))
          : 0;
        return { candidateWins, ties, baselineWins, skipped, unvoted, decided, netWinRate };
      }

      function computeVerdict() {
        const defectTotals = {};
        for (const d of data.visualDefects) {
          defectTotals[d.id] = { label: d.label, baseline: 0, candidate: 0, delta: 0 };
        }

        const casesOut = data.cases.map((c) => {
          const mapping = data.revealMap[c.id];
          const vote = state.votes[c.id] || null;
          const mode = hasAnyImages(c) ? 'visual' : 'text-only';
          let winner = null;
          if (vote === 'tie') {
            winner = 'tie';
          } else if (vote === 'A' || vote === 'B') {
            winner = mapping[vote];
          }

          const defA = mode === 'visual' ? getDefects(c.id, 'A') : [];
          const defB = mode === 'visual' ? getDefects(c.id, 'B') : [];
          const baselineDefects = mapping.A === 'baseline' ? defA : defB;
          const candidateDefects = mapping.A === 'candidate' ? defA : defB;

          for (const id of baselineDefects) {
            if (defectTotals[id]) defectTotals[id].baseline += 1;
          }
          for (const id of candidateDefects) {
            if (defectTotals[id]) defectTotals[id].candidate += 1;
          }

          return {
            id: c.id,
            title: c.title,
            category: c.category,
            mode,
            blindMapping: mapping,
            rawVote: vote,
            winner,
            defects: { baseline: baselineDefects, candidate: candidateDefects },
            note: state.notes[c.id] || ''
          };
        });

        for (const d of data.visualDefects) {
          defectTotals[d.id].delta = defectTotals[d.id].candidate - defectTotals[d.id].baseline;
        }

        const overall = tallyBucket(casesOut);
        const visualSummary = tallyBucket(casesOut.filter((c) => c.mode === 'visual'));
        const textSummary = tallyBucket(casesOut.filter((c) => c.mode === 'text-only'));
        const primary = visualSummary.decided > 0 ? visualSummary : overall;

        let recommendation = 'No Visual Votes';
        if (primary.decided > 0) {
          if (primary.candidateWins > primary.baselineWins) recommendation = 'Candidate Better';
          else if (primary.baselineWins > primary.candidateWins) recommendation = 'Baseline Better';
          else recommendation = 'Mixed / Trade-off';
        }

        return {
          runId: data.runId,
          skill: data.skill,
          suiteVersion: data.suiteVersion,
          baselineRef: data.baselineRef,
          revealedAt: new Date().toISOString(),
          summary: {
            candidateWins: primary.candidateWins,
            ties: primary.ties,
            baselineWins: primary.baselineWins,
            skipped: overall.skipped,
            unvoted: overall.unvoted,
            netWinRate: primary.netWinRate,
            recommendation,
            visualSummary,
            textSummary,
            defectTotals,
            layer2: data.layer2Summary
          },
          cases: casesOut
        };
      }

      function renderMarkdownSummary(v) {
        const l2 = v.summary.layer2;
        const vs = v.summary.visualSummary;
        const ts = v.summary.textSummary;
        const lines = [
          '### Eval Verdict: ' + v.skill + ' (' + v.runId + ')',
          '- Baseline: \`' + v.baselineRef + '\`',
          '- Visual A/B (Cand / Tie / Base / Skip): **' + vs.candidateWins + ' / ' + vs.ties + ' / ' + vs.baselineWins + ' / ' + vs.skipped + '** (' + v.summary.recommendation + ', Net: ' + (vs.netWinRate >= 0 ? '+' : '') + vs.netWinRate + '%)',
          '- Text-Only (Cand / Tie / Base / Skip): **' + ts.candidateWins + ' / ' + ts.ties + ' / ' + ts.baselineWins + ' / ' + ts.skipped + '**',
          '- Layer 2 Prompt Checks: Baseline **' + l2.baselinePassed + '/' + l2.baselineTotal + '** (' + l2.baselineRate + '%) vs Candidate **' + l2.candidatePassed + '/' + l2.candidateTotal + '** (' + l2.candidateRate + '%) | Delta: **' + (l2.deltaRate >= 0 ? '+' : '') + l2.deltaRate + '%**',
          '',
          '| Case | Mode | Category | A/B Mapping | Winner | Cand Defects | Base Defects |',
          '| --- | --- | --- | --- | --- | --- | --- |'
        ];
        for (const c of v.cases) {
          const outcome = c.rawVote === 'skip' ? 'skipped' : (c.winner || 'unvoted');
          lines.push(
            '| ' + c.title + ' | \`' + c.mode + '\` | \`' + c.category + '\` | A=' + c.blindMapping.A + ', B=' + c.blindMapping.B +
            ' | ' + outcome +
            ' | ' + (c.defects.candidate.join(', ') || '—') +
            ' | ' + (c.defects.baseline.join(', ') || '—') + ' |'
          );
        }
        return lines.join('\\n');
      }

      function renderVerdict() {
        const root = document.getElementById('verdict-root');
        if (!state.revealed) {
          root.className = 'hidden';
          root.innerHTML = '';
          return;
        }
        root.className = '';
        const v = computeVerdict();
        const l2 = v.summary.layer2;
        const vs = v.summary.visualSummary;
        const ts = v.summary.textSummary;

        const defectRows = Object.entries(v.summary.defectTotals)
          .map(([, row]) => {
            const dStr = row.delta > 0 ? '+' + row.delta : String(row.delta);
            return '<tr><td>' + esc(row.label) + '</td><td class="mono">' + row.baseline +
              '</td><td class="mono">' + row.candidate + '</td><td class="mono">' + dStr + '</td></tr>';
          })
          .join('');

        const caseRows = v.cases
          .map((c) => {
            const outcome = c.rawVote === 'skip' ? 'skipped' : (c.winner || 'unvoted');
            return '<tr>' +
              '<td><strong>' + esc(c.title) + '</strong></td>' +
              '<td class="mono">' + esc(c.mode) + '</td>' +
              '<td class="mono">A=' + esc(c.blindMapping.A) + ', B=' + esc(c.blindMapping.B) + '</td>' +
              '<td>' + esc(outcome) + '</td>' +
              '<td class="mono">' + esc(c.defects.candidate.join(', ') || '—') + '</td>' +
              '<td class="mono">' + esc(c.defects.baseline.join(', ') || '—') + '</td>' +
              '<td>' + esc(c.note || '—') + '</td>' +
              '</tr>';
          })
          .join('');

        root.innerHTML = '<div class="card">' +
          '<div class="case-header">' +
            '<h2>Unblinded Verdict Summary</h2>' +
            '<div class="controls">' +
              '<button type="button" class="btn" id="copy-md-btn">Copy Markdown Summary</button>' +
              '<button type="button" class="btn primary" id="download-verdict-btn">Download verdict.json</button>' +
            '</div>' +
          '</div>' +
          '<div class="summary-grid">' +
            '<div class="stat-box"><div class="stat-label">Recommendation</div><div class="stat-value" style="font-size:18px">' + esc(v.summary.recommendation) + '</div></div>' +
            '<div class="stat-box"><div class="stat-label">Visual A/B (C/T/B)</div><div class="stat-value mono">' + vs.candidateWins + ' / ' + vs.ties + ' / ' + vs.baselineWins + '</div></div>' +
            '<div class="stat-box"><div class="stat-label">Text-Only (C/T/B/S)</div><div class="stat-value mono">' + ts.candidateWins + ' / ' + ts.ties + ' / ' + ts.baselineWins + ' / ' + ts.skipped + '</div></div>' +
            '<div class="stat-box"><div class="stat-label">Visual Net Win Rate</div><div class="stat-value mono">' + (vs.netWinRate >= 0 ? '+' : '') + vs.netWinRate + '%</div></div>' +
          '</div>' +
          '<div class="muted mono" style="font-size:12px;margin-bottom:14px">' +
            'Layer 2 Checks: Baseline ' + l2.baselinePassed + '/' + l2.baselineTotal + ' (' + l2.baselineRate + '%) &rarr; Candidate ' +
            l2.candidatePassed + '/' + l2.candidateTotal + ' (' + l2.candidateRate + '%, ' + (l2.deltaRate >= 0 ? '+' : '') + l2.deltaRate + '%)' +
          '</div>' +
          '<h3 style="margin:14px 0 6px;font-size:14px">Veto Defect Delta (Visual Cases)</h3>' +
          '<table><thead><tr><th>Defect</th><th>Baseline</th><th>Candidate</th><th>Delta (Cand - Base)</th></tr></thead><tbody>' + defectRows + '</tbody></table>' +
          '<h3 style="margin:18px 0 6px;font-size:14px">Per-Case Breakdown</h3>' +
          '<table><thead><tr><th>Case</th><th>Mode</th><th>Blind Map</th><th>Winner</th><th>Cand Defects</th><th>Base Defects</th><th>Notes</th></tr></thead><tbody>' + caseRows + '</tbody></table>' +
        '</div>';

        document.getElementById('download-verdict-btn').addEventListener('click', () => {
          const blob = new Blob([JSON.stringify(v, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'verdict.json';
          a.click();
          URL.revokeObjectURL(url);
        });

        document.getElementById('copy-md-btn').addEventListener('click', async (ev) => {
          const md = renderMarkdownSummary(v);
          try {
            await navigator.clipboard.writeText(md);
            ev.currentTarget.textContent = 'Copied!';
            setTimeout(() => { ev.currentTarget.textContent = 'Copy Markdown Summary'; }, 1400);
          } catch {}
        });
      }

      let lightboxCase = null;
      let lightboxModel = null;
      const lightbox = document.getElementById('lightbox');

      function openLightbox(target) {
        const c = currentCase();
        lightboxCase = c;
        lightboxModel = getSelectedModel(c);
        setLightboxTarget(target);
        if (!lightbox.open) lightbox.showModal();
      }

      function setLightboxTarget(target) {
        if (!lightboxCase) return;
        const c = lightboxCase;
        const tabs = [];
        const imgA = getImageForModel(c.sideA, lightboxModel);
        const imgB = getImageForModel(c.sideB, lightboxModel);
        if (imgA) tabs.push({ id: 'A', label: 'Option A', src: imgA.dataUri });
        if (imgB) tabs.push({ id: 'B', label: 'Option B', src: imgB.dataUri });
        if (c.referenceImage) tabs.push({ id: 'ref', label: 'Style Ref', src: c.referenceImage });
        if (tabs.length === 0) return;

        const chosen = tabs.find((t) => t.id === target) || tabs[0];
        document.getElementById('lb-img').src = chosen.src;
        const tabsEl = document.getElementById('lb-tabs');
        tabsEl.innerHTML = tabs
          .map((t) => '<button type="button" class="btn small ' + (t.id === chosen.id ? 'active' : '') + '" data-lb="' + t.id + '">' + esc(t.label) + '</button>')
          .join('');
        tabsEl.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => setLightboxTarget(btn.getAttribute('data-lb')));
        });
      }

      document.getElementById('lb-close').addEventListener('click', () => lightbox.close());
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.close();
      });

      function render() {
        renderTabs();
        const c = currentCase();
        const models = getCaseModels(c);
        const selectedModel = getSelectedModel(c);
        const imageMode = models.length > 0;
        const vote = state.votes[c.id] || null;

        const refHtml = c.referenceImage
          ? '<details class="ref-bar" open><summary style="cursor:pointer;font-size:12px;font-weight:600;margin-right:8px">Style Reference</summary>' +
            '<img class="ref-thumb" id="ref-zoom" src="' + esc(c.referenceImage) + '" alt="Style reference" />' +
            '<div class="ref-meta"><strong>Reference Note:</strong> ' + esc(c.referenceNote || '—') + '</div></details>'
          : '';

        const modelHtml = models.length > 1
          ? '<div class="model-bar"><span class="mono">Model:</span>' +
            models.map((m) => '<button type="button" class="btn small ' + (m === selectedModel ? 'active' : '') + '" data-model="' + esc(m) + '">' + esc(m) + '</button>').join('') +
            '</div>'
          : '';

        let modeBannerHtml = '';
        if (!imageMode) {
          if (c.expectedMode === 'boundary-clarify-or-decline') {
            modeBannerHtml =
              '<div class="mode-banner">' +
                '<strong>Boundary / Text-Only Case &mdash; No Image Expected</strong>' +
                '<span>Evaluates out-of-scope clarification/refusal text below. Visual defect tags are hidden; vote on text clarity or press <code>0</code> to skip.</span>' +
              '</div>';
          } else if (c.category === 'template') {
            modeBannerHtml =
              '<div class="mode-banner">' +
                '<strong>Reusable Template Case (Prompt-Only) &mdash; No Image Expected</strong>' +
                '<span>Evaluates a reusable <code>[INSERT SUBJECT]</code> template with no concrete subject to render. Visual defect tags are hidden; vote on template quality or press <code>0</code> to skip.</span>' +
              '</div>';
          } else {
            modeBannerHtml =
              '<div class="mode-banner">' +
                '<strong>Prompt-Only Review &mdash; No Rendered Images Attached Yet</strong>' +
                '<span>Compare the compiled prompts directly below, or press <code>0</code> to skip.</span>' +
              '</div>';
          }
        }

        const drawerOpen = !imageMode;
        const drawerId = 'prompt-drawer';

        document.getElementById('case-root').innerHTML =
          '<section class="card">' +
            '<div class="case-header">' +
              '<h2>' + esc(c.title) + '</h2>' +
              '<div class="controls">' +
                '<span class="pill">' + esc(c.category) + '</span>' +
                '<span class="pill">' + (imageMode ? 'visual A/B' : 'text-only') + '</span>' +
                (c.expectedAspectRatio ? '<span class="pill">aspect=' + esc(c.expectedAspectRatio) + '</span>' : '') +
                (c.expectedMode ? '<span class="pill">' + esc(c.expectedMode) + '</span>' : '') +
              '</div>' +
            '</div>' +
            '<div class="request-label">User Request</div>' +
            '<div class="request-box">' + esc(c.userRequest) + '</div>' +
            refHtml +
          '</section>' +
          modeBannerHtml +
          modelHtml +
          '<section class="ab-grid">' +
            renderSideCard(c, 'A', c.sideA, selectedModel, imageMode) +
            renderSideCard(c, 'B', c.sideB, selectedModel, imageMode) +
          '</section>' +
          '<section class="card">' +
            '<div class="vote-bar">' +
              '<div class="vote-buttons">' +
                '<button type="button" class="btn ' + (vote === 'A' ? 'active' : '') + '" data-vote="A">Option A Wins <span class="kbd">1</span></button>' +
                '<button type="button" class="btn ' + (vote === 'tie' ? 'active' : '') + '" data-vote="tie">Tie <span class="kbd">2</span></button>' +
                '<button type="button" class="btn ' + (vote === 'B' ? 'active' : '') + '" data-vote="B">Option B Wins <span class="kbd">3</span></button>' +
                '<button type="button" class="btn ' + (vote === 'skip' ? 'active' : '') + '" data-vote="skip">Skip / N/A <span class="kbd">0</span></button>' +
              '</div>' +
              '<span class="mono muted" style="font-size:11px">Keys: &larr;/&rarr; case &middot; 1/2/3/0 vote &middot; P drawer</span>' +
            '</div>' +
            '<div class="request-label">Reviewer Notes (Optional)</div>' +
            '<textarea class="notes" id="case-notes" placeholder="Why did this option win? Any subtle brush, palette, or bleed observation?">' + esc(state.notes[c.id] || '') + '</textarea>' +
          '</section>' +
          '<details class="drawer" id="' + drawerId + '"' + (drawerOpen ? ' open' : '') + '>' +
            '<summary><span>Prompt &amp; Automated Checks Drawer</span><span class="mono muted" style="font-size:11px">toggle: P</span></summary>' +
            '<div class="drawer-grid">' +
              renderDrawerSide('A', c.sideA) +
              renderDrawerSide('B', c.sideB) +
            '</div>' +
          '</details>';

        document.querySelectorAll('[data-model]').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.modelByCase[c.id] = btn.getAttribute('data-model');
            saveState();
            render();
          });
        });

        document.querySelectorAll('[data-vote]').forEach((btn) => {
          btn.addEventListener('click', () => setVote(c.id, btn.getAttribute('data-vote')));
        });

        document.querySelectorAll('[data-defect]').forEach((btn) => {
          btn.addEventListener('click', () => {
            toggleDefect(c.id, btn.getAttribute('data-side'), btn.getAttribute('data-defect'));
          });
        });

        document.querySelectorAll('[data-open-lb]').forEach((el) => {
          el.addEventListener('click', () => openLightbox(el.getAttribute('data-open-lb')));
        });

        const refZoom = document.getElementById('ref-zoom');
        if (refZoom) refZoom.addEventListener('click', () => openLightbox('ref'));

        const notesEl = document.getElementById('case-notes');
        notesEl.addEventListener('input', () => {
          state.notes[c.id] = notesEl.value;
          saveState();
        });

        renderVerdict();
      }

      document.getElementById('prev-btn').addEventListener('click', () => {
        if (state.index > 0) {
          state.index -= 1;
          saveState();
          render();
        }
      });

      document.getElementById('next-btn').addEventListener('click', () => {
        if (state.index < data.cases.length - 1) {
          state.index += 1;
          saveState();
          render();
        }
      });

      document.getElementById('theme-toggle').addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', state.theme);
        saveState();
      });

      document.getElementById('reset-btn').addEventListener('click', () => {
        if (!confirm('Reset all votes, defects, notes, and reveal state for this run?')) return;
        state.votes = {};
        state.defects = {};
        state.notes = {};
        state.revealed = false;
        saveState();
        render();
      });

      document.getElementById('reveal-btn').addEventListener('click', () => {
        if (!state.revealed) {
          const unvoted = data.cases.filter((c) => !state.votes[c.id]).length;
          if (unvoted > 0 && !confirm(unvoted + ' case(s) are still unvoted. Reveal identities anyway?')) {
            return;
          }
          state.revealed = true;
        } else {
          state.revealed = false;
        }
        saveState();
        render();
      });

      document.addEventListener('keydown', (e) => {
        const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
        if (tag === 'textarea' || tag === 'input') return;

        if (lightbox.open) {
          if (e.key === 'a' || e.key === 'A') setLightboxTarget('A');
          else if (e.key === 'b' || e.key === 'B') setLightboxTarget('B');
          else if (e.key === 'r' || e.key === 'R') setLightboxTarget('ref');
          else if (e.key === 'Escape') lightbox.close();
          return;
        }

        const c = currentCase();
        if (e.key === 'ArrowLeft' && state.index > 0) {
          state.index -= 1;
          saveState();
          render();
        } else if (e.key === 'ArrowRight' && state.index < data.cases.length - 1) {
          state.index += 1;
          saveState();
          render();
        } else if (e.key === '1') {
          setVote(c.id, 'A');
        } else if (e.key === '2') {
          setVote(c.id, 'tie');
        } else if (e.key === '3') {
          setVote(c.id, 'B');
        } else if (e.key === '0') {
          setVote(c.id, 'skip');
        } else if (e.key === 'p' || e.key === 'P') {
          const drawer = document.getElementById('prompt-drawer');
          if (drawer) drawer.open = !drawer.open;
        }
      });

      render();
    })();
  </script>
</body>
</html>
`
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}
