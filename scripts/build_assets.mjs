/**
 * Generates vibrant, theme-paired SVGs (dark & light) for Jimmy's GitHub profile
 * using the "Aurora Horizon" design system:
 *   - assets/projects/stockpulse-ai-{dark,light}.svg
 *   - assets/projects/overlap-spec-agent-{dark,light}.svg
 *   - assets/projects/keepmore-{dark,light}.svg
 *   - assets/projects/fileflow-{dark,light}.svg
 *   - assets/projects/cramcue-{dark,light}.svg
 *   - assets/projects/git-detective-{dark,light}.svg
 *   - assets/projects/chinese-history-animator-{dark,light}.svg
 *   - assets/banners/footer-{dark,light}.svg
 *
 * Pure standard SVG 1.1 primitives (no foreignObject, no external font @imports)
 * for crisp, reliable rendering across GitHub Desktop, Mobile, Light & Dark modes.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', Helvetica, Arial, sans-serif";
const FONT_MONO = "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

function escXml(str) {
  return String(str)
    .replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const THEMES = {
  dark: {
    cardBgStart: '#0D1322',
    cardBgEnd: '#111827',
    panelBg: '#090E1A',
    border: '#1E293B',
    panelBorder: '#1E293B',
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#94A3B8',
    textDim: '#64748B',
    pillBg: '#162033',
    pillBorder: '#283650',
    pillText: '#CBD5E1',
    gridLine: '#1E293B',
    barTrack: '#162033',
    barMuted: '#334155',
    spyLine: '#475569',
    glowOpacity: '0.16',
    accentLineOp: '0.88'
  },
  light: {
    cardBgStart: '#FFFFFF',
    cardBgEnd: '#F8FAFC',
    panelBg: '#F8FAFC',
    border: '#E2E8F0',
    panelBorder: '#E2E8F0',
    textPrimary: '#0F172A',
    textSecondary: '#334155',
    textMuted: '#475569',
    textDim: '#64748B',
    pillBg: '#F1F5F9',
    pillBorder: '#CBD5E1',
    pillText: '#334155',
    gridLine: '#E2E8F0',
    barTrack: '#E2E8F0',
    barMuted: '#CBD5E1',
    spyLine: '#94A3B8',
    glowOpacity: '0.09',
    accentLineOp: '0.92'
  }
};

// Harmonized jewel-tone accents drawn from the Twilight Horizon banner
const ACCENTS = {
  emeraldCyan: {
    dark:  { a: '#34D399', b: '#38BDF8', eyebrow: '#6EE7B7', statusBg: '#062C2B', statusBorder: '#0F766E', statusText: '#6EE7B7', dot: '#34D399' },
    light: { a: '#059669', b: '#0284C7', eyebrow: '#059669', statusBg: '#ECFDF5', statusBorder: '#A7F3D0', statusText: '#047857', dot: '#10B981' }
  },
  violetRose: {
    dark:  { a: '#C084FC', b: '#F472B6', eyebrow: '#E9D5FF', statusBg: '#2E1065', statusBorder: '#7E22CE', statusText: '#F3E8FF', dot: '#D946EF' },
    light: { a: '#9333EA', b: '#DB2777', eyebrow: '#7E22CE', statusBg: '#FAF5FF', statusBorder: '#E9D5FF', statusText: '#7E22CE', dot: '#A855F7' }
  },
  tealMint: {
    dark:  { a: '#2DD4BF', b: '#34D399', eyebrow: '#5EEAD4', statusBg: '#042F2E', statusBorder: '#0F766E', statusText: '#99F6E4', dot: '#2DD4BF' },
    light: { a: '#0F7B6C', b: '#059669', eyebrow: '#0F7B6C', statusBg: '#F0FDFA', statusBorder: '#99F6E4', statusText: '#0F766E', dot: '#14B8A6' }
  },
  skyIndigo: {
    dark:  { a: '#38BDF8', b: '#818CF8', eyebrow: '#7DD3FC', statusBg: '#0C253A', statusBorder: '#0369A1', statusText: '#BAE6FD', dot: '#38BDF8' },
    light: { a: '#0284C7', b: '#4F46E5', eyebrow: '#0284C7', statusBg: '#F0F9FF', statusBorder: '#BAE6FD', statusText: '#0369A1', dot: '#0284C7' }
  },
  coralAmber: {
    dark:  { a: '#FB7185', b: '#FBBF24', eyebrow: '#FDA4AF', statusBg: '#3B1320', statusBorder: '#9F1239', statusText: '#FDA4AF', dot: '#FB7185' },
    light: { a: '#E11D48', b: '#D97706', eyebrow: '#E11D48', statusBg: '#FFF1F2', statusBorder: '#FECDD3', statusText: '#BE123C', dot: '#F43F5E' }
  },
  indigoViolet: {
    dark:  { a: '#818CF8', b: '#C084FC', eyebrow: '#A5B4FC', statusBg: '#1E1B4B', statusBorder: '#4338CA', statusText: '#C7D2FE', dot: '#A78BFA' },
    light: { a: '#4F46E5', b: '#9333EA', eyebrow: '#4F46E5', statusBg: '#EEF2FF', statusBorder: '#C7D2FE', statusText: '#4338CA', dot: '#6366F1' }
  },
  crimsonGold: {
    dark:  { a: '#F43F5E', b: '#F59E0B', eyebrow: '#FCD34D', statusBg: '#381B0E', statusBorder: '#B45309', statusText: '#FDE68A', dot: '#F59E0B' },
    light: { a: '#DC2626', b: '#D97706', eyebrow: '#B45309', statusBg: '#FFFBEB', statusBorder: '#FDE68A', statusText: '#B45309', dot: '#D97706' }
  }
};

function writeSvg(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.trim() + '\n', 'utf8');
  console.log('Generated:', relPath);
}

// ---------------------------------------------------------------------------
// PROJECT CARD BUILDER (840 x 164 — tighter vertical cadence for 7 cards)
// ---------------------------------------------------------------------------
function buildProjectCard({ id, mode, accentKey, eyebrow, title, status, statusWidth, line1, line2, chips, microVisual }) {
  const t = THEMES[mode];
  const ac = ACCENTS[accentKey][mode];
  const uid = `${id}-${mode}`;

  let chipX = 0;
  const chipSvg = chips.map((label) => {
    const w = Math.max(54, label.length * 7.0 + 18);
    const el = `<g transform="translate(${chipX}, 0)">
        <rect width="${w.toFixed(0)}" height="22" rx="5" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="0.9"/>
        <text x="${(w / 2).toFixed(1)}" y="14.5" text-anchor="middle" fill="${t.pillText}" font-family="${FONT_MONO}" font-size="10.2">${escXml(label)}</text>
      </g>`;
    chipX += Math.round(w) + 7;
    return el;
  }).join('\n      ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="164" viewBox="0 0 840 164" fill="none" role="img" aria-label="${escXml(title)} — ${escXml(line1)}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="840" y2="164" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${t.cardBgStart}"/>
      <stop offset="100%" stop-color="${t.cardBgEnd}"/>
    </linearGradient>
    <radialGradient id="${uid}-glow" cx="88%" cy="16%" r="54%">
      <stop offset="0%" stop-color="${ac.a}" stop-opacity="${t.glowOpacity}"/>
      <stop offset="55%" stop-color="${ac.b}" stop-opacity="${mode === 'dark' ? '0.07' : '0.04'}"/>
      <stop offset="100%" stop-color="${t.cardBgEnd}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${uid}-topline" x1="0" y1="0" x2="430" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${ac.a}" stop-opacity="${t.accentLineOp}"/>
      <stop offset="55%" stop-color="${ac.b}" stop-opacity="${mode === 'dark' ? '0.6' : '0.65'}"/>
      <stop offset="100%" stop-color="${ac.b}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${uid}-rail" x1="0" y1="14" x2="0" y2="150" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${ac.a}"/>
      <stop offset="100%" stop-color="${ac.b}"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <rect x="0.5" y="0.5" width="839" height="163" rx="14"/>
    </clipPath>
  </defs>

  <g clip-path="url(#${uid}-clip)">
    <rect width="840" height="164" fill="url(#${uid}-bg)"/>
    <rect width="840" height="164" fill="url(#${uid}-glow)"/>

    <!-- Vibrant top accent highlight + crisp left accent rail -->
    <line x1="0" y1="1.2" x2="430" y2="1.2" stroke="url(#${uid}-topline)" stroke-width="2.2"/>
    <rect x="0" y="15" width="3.2" height="134" rx="1.6" fill="url(#${uid}-rail)"/>

    <!-- Left Content Column -->
    <g transform="translate(30, 21)">
      <text x="0" y="12" fill="${ac.eyebrow}" font-family="${FONT_MONO}" font-size="10.2" font-weight="600" letter-spacing="0.8">${escXml(eyebrow)}</text>
      <g transform="translate(${514 - statusWidth}, -2)">
        <rect width="${statusWidth}" height="21" rx="10.5" fill="${ac.statusBg}" stroke="${ac.statusBorder}" stroke-width="0.95"/>
        <circle cx="11" cy="10.5" r="2.7" fill="${ac.dot}"/>
        <text x="20" y="14" fill="${ac.statusText}" font-family="${FONT_MONO}" font-size="9.3" font-weight="600" letter-spacing="0.4">${escXml(status)}</text>
      </g>

      <text x="0" y="43" fill="${t.textPrimary}" font-family="${FONT_SANS}" font-size="21.5" font-weight="700" letter-spacing="-0.4">${escXml(title)}</text>

      <text x="0" y="70" fill="${t.textSecondary}" font-family="${FONT_SANS}" font-size="13.2">${escXml(line1)}</text>
      <text x="0" y="89" fill="${t.textMuted}" font-family="${FONT_SANS}" font-size="13.2">${escXml(line2)}</text>

      <g transform="translate(0, 106)">
      ${chipSvg}
      </g>
    </g>

    <!-- Right Micro-Visual Telemetry Box -->
    <g transform="translate(566, 16)">
      <rect width="252" height="132" rx="10" fill="${t.panelBg}" stroke="${t.panelBorder}" stroke-width="1"/>
      ${microVisual(t, ac, uid)}
    </g>
  </g>
  <rect x="0.5" y="0.5" width="839" height="163" rx="14" stroke="${t.border}" stroke-width="1"/>
</svg>`;
}

// Micro-visual 1: StockPulse AI V8 (Live Equity Curve + Screener / Practice Account)
function microStockPulse(t, ac, uid) {
  return `
      <defs>
        <linearGradient id="${uid}-eq" x1="16" y1="94" x2="234" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${ac.a}"/>
          <stop offset="100%" stop-color="${ac.b}"/>
        </linearGradient>
        <linearGradient id="${uid}-eqfill" x1="0" y1="42" x2="0" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${ac.a}" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="${ac.a}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <text x="14" y="20" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.2" letter-spacing="0.5">V8 TERMINAL · 5,000+ US</text>
      <text x="238" y="20" text-anchor="end" fill="${ac.eyebrow}" font-family="${FONT_MONO}" font-size="9.2" font-weight="600">33 PRs</text>
      <line x1="14" y1="29" x2="238" y2="29" stroke="${t.gridLine}" stroke-width="0.9"/>

      <line x1="16" y1="54" x2="236" y2="54" stroke="${t.gridLine}" stroke-width="0.7" stroke-dasharray="2 3"/>
      <line x1="16" y1="78" x2="236" y2="78" stroke="${t.gridLine}" stroke-width="0.7" stroke-dasharray="2 3"/>

      <path d="M 18 93 L 54 87 L 88 91 L 122 79 L 158 69 L 196 57 L 234 46" stroke="${t.spyLine}" stroke-width="1.4" stroke-dasharray="4 3" stroke-linecap="round"/>

      <path d="M 18 93 L 54 85 L 88 94 L 122 73 L 158 65 L 196 55 L 234 47 L 234 99 L 18 99 Z" fill="url(#${uid}-eqfill)"/>
      <path d="M 18 93 L 54 85 L 88 94 L 122 73 L 158 65 L 196 55 L 234 47" stroke="url(#${uid}-eq)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="234" cy="47" r="3.4" fill="${ac.b}"/>

      <line x1="14" y1="104" x2="238" y2="104" stroke="${t.gridLine}" stroke-width="0.9"/>
      <text x="14" y="120" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="9.2">Heatmap · Alerts · $10k Sim</text>`;
}

// Micro-visual 2: Overlap + Spec-Driven PR Agent (6-Helper Pipeline + Job Board Sync)
function microOverlapAgent(t, ac, uid) {
  return `
      <defs>
        <linearGradient id="${uid}-bar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${ac.a}"/>
          <stop offset="100%" stop-color="${ac.b}"/>
        </linearGradient>
      </defs>
      <text x="14" y="20" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.2" letter-spacing="0.5">6-HELPER PR WORKFLOW</text>
      <text x="238" y="20" text-anchor="end" fill="${ac.b}" font-family="${FONT_MONO}" font-size="9.2" font-weight="600">WEEKLY</text>
      <line x1="14" y1="29" x2="238" y2="29" stroke="${t.gridLine}" stroke-width="0.9"/>

      <!-- 3-step spec-driven pipeline chips -->
      <rect x="14" y="40" width="66" height="32" rx="6" fill="${t.pillBg}" stroke="${ac.a}" stroke-opacity="0.65" stroke-width="1"/>
      <text x="47" y="59" text-anchor="middle" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="8.8" font-weight="600">SPEC</text>

      <line x1="80" y1="56" x2="93" y2="56" stroke="${ac.a}" stroke-width="1.4"/>

      <rect x="93" y="40" width="66" height="32" rx="6" fill="${ac.statusBg}" stroke="${ac.b}" stroke-opacity="0.75" stroke-width="1"/>
      <text x="126" y="59" text-anchor="middle" fill="${ac.statusText}" font-family="${FONT_MONO}" font-size="8.8" font-weight="600">PATCH</text>

      <line x1="159" y1="56" x2="172" y2="56" stroke="${ac.b}" stroke-width="1.4"/>

      <rect x="172" y="40" width="66" height="32" rx="6" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <text x="205" y="59" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="8.8" font-weight="600">VERIFY</text>

      <!-- Skill match bar -->
      <text x="14" y="88" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="9">AU/US Boards · 19 Skills</text>
      <rect x="14" y="93" width="224" height="4.5" rx="2.25" fill="${t.barTrack}"/>
      <rect x="14" y="93" width="186" height="4.5" rx="2.25" fill="url(#${uid}-bar)"/>

      <line x1="14" y1="104" x2="238" y2="104" stroke="${t.gridLine}" stroke-width="0.9"/>
      <text x="14" y="120" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="9.2">Greenhouse · Lever · Workday</text>`;
}

// Micro-visual 3: KeepMore (Teal Interactive Tax & Runway Sliders)
function microKeepMore(t, ac, uid) {
  return `
      <defs>
        <linearGradient id="${uid}-sl" x1="14" y1="0" x2="238" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${ac.a}"/>
          <stop offset="100%" stop-color="${ac.b}"/>
        </linearGradient>
      </defs>
      <text x="14" y="20" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.2" letter-spacing="0.5">AU TAX &amp; RUNWAY</text>
      <text x="238" y="20" text-anchor="end" fill="${ac.eyebrow}" font-family="${FONT_MONO}" font-size="9.2" font-weight="600">FY 26-27</text>
      <line x1="14" y1="29" x2="238" y2="29" stroke="${t.gridLine}" stroke-width="0.9"/>

      <text x="14" y="46" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="9.5">Take-Home &amp; Brackets</text>
      <text x="238" y="46" text-anchor="end" fill="${ac.a}" font-family="${FONT_MONO}" font-size="9.5" font-weight="600">LIVE</text>
      <rect x="14" y="53" width="224" height="5" rx="2.5" fill="${t.barTrack}"/>
      <rect x="14" y="53" width="162" height="5" rx="2.5" fill="url(#${uid}-sl)"/>
      <circle cx="176" cy="55.5" r="4.1" fill="${ac.b}" stroke="${t.panelBg}" stroke-width="1.5"/>

      <text x="14" y="76" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="9.5">Super Cap &amp; Lean Runway</text>
      <text x="238" y="76" text-anchor="end" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.5">36 MO</text>
      <rect x="14" y="83" width="224" height="5" rx="2.5" fill="${t.barTrack}"/>
      <rect x="14" y="83" width="124" height="5" rx="2.5" fill="${ac.a}" fill-opacity="0.72"/>
      <circle cx="138" cy="85.5" r="4.1" fill="${ac.a}" stroke="${t.panelBg}" stroke-width="1.5"/>

      <line x1="14" y1="104" x2="238" y2="104" stroke="${t.gridLine}" stroke-width="0.9"/>
      <text x="14" y="120" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="9.2">Zero Backend · WCAG AA</text>`;
}

// Micro-visual 4: FileFlow (Sky-Indigo 600-File Eval + Go Win x64 Launcher)
function microFileFlow(t, ac, uid) {
  return `
      <defs>
        <linearGradient id="${uid}-bar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${ac.a}"/>
          <stop offset="100%" stop-color="${ac.b}"/>
        </linearGradient>
      </defs>
      <text x="14" y="20" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.2" letter-spacing="0.5">600-FILE EVAL · GO + PY</text>
      <text x="238" y="20" text-anchor="end" fill="${ac.eyebrow}" font-family="${FONT_MONO}" font-size="9.2" font-weight="600">100%</text>
      <line x1="14" y1="29" x2="238" y2="29" stroke="${t.gridLine}" stroke-width="0.9"/>

      <text x="14" y="47" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="9.5">Default Precision</text>
      <text x="238" y="47" text-anchor="end" fill="${ac.a}" font-family="${FONT_MONO}" font-size="9.5" font-weight="700">384/384 · 100%</text>
      <rect x="14" y="53" width="224" height="5.8" rx="2.9" fill="${t.barTrack}"/>
      <rect x="14" y="53" width="224" height="5.8" rx="2.9" fill="url(#${uid}-bar)"/>

      <text x="14" y="77" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="9.5">With Local OCR</text>
      <text x="238" y="77" text-anchor="end" fill="${ac.b}" font-family="${FONT_MONO}" font-size="9.5" font-weight="700">600/600 · 100%</text>
      <rect x="14" y="83" width="224" height="5.8" rx="2.9" fill="${t.barTrack}"/>
      <rect x="14" y="83" width="224" height="5.8" rx="2.9" fill="url(#${uid}-bar)" fill-opacity="0.82"/>

      <line x1="14" y1="104" x2="238" y2="104" stroke="${t.gridLine}" stroke-width="0.9"/>
      <text x="14" y="120" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="9.2">Win x64 · Watch Folder · OCR</text>`;
}

// Micro-visual 5: CramCue (Coral-Amber Pre-Beta Gate 4B & 144 Automated Tests)
function microCramCue(t, ac, uid) {
  return `
      <defs>
        <linearGradient id="${uid}-bar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${ac.a}"/>
          <stop offset="100%" stop-color="${ac.b}"/>
        </linearGradient>
      </defs>
      <text x="14" y="20" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.2" letter-spacing="0.5">PRE-BETA GATE 4B</text>
      <text x="238" y="20" text-anchor="end" fill="${ac.b}" font-family="${FONT_MONO}" font-size="9.2" font-weight="600">0.73ms p50</text>
      <line x1="14" y1="29" x2="238" y2="29" stroke="${t.gridLine}" stroke-width="0.9"/>

      <text x="14" y="47" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="9.5">160-Case Gate</text>
      <text x="238" y="47" text-anchor="end" fill="${ac.a}" font-family="${FONT_MONO}" font-size="9.5" font-weight="700">160/160 · 0 FA</text>
      <rect x="14" y="53" width="224" height="5.8" rx="2.9" fill="${t.barTrack}"/>
      <rect x="14" y="53" width="224" height="5.8" rx="2.9" fill="url(#${uid}-bar)"/>

      <text x="14" y="77" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="9.5">Vitest Suites</text>
      <text x="238" y="77" text-anchor="end" fill="${ac.b}" font-family="${FONT_MONO}" font-size="9.5" font-weight="700">144/144 PASS</text>
      <rect x="14" y="83" width="224" height="5.8" rx="2.9" fill="${t.barTrack}"/>
      <rect x="14" y="83" width="224" height="5.8" rx="2.9" fill="url(#${uid}-bar)" fill-opacity="0.82"/>

      <line x1="14" y1="104" x2="238" y2="104" stroke="${t.gridLine}" stroke-width="0.9"/>
      <text x="14" y="120" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="9.2">5-Tier CAS · SymPy · Redis</text>`;
}

// Micro-visual 6: Git Detective (Indigo-Violet Suspect Scoring Bars)
function microGitDetective(t, ac, uid) {
  return `
      <defs>
        <linearGradient id="${uid}-bar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${ac.a}"/>
          <stop offset="100%" stop-color="${ac.b}"/>
        </linearGradient>
      </defs>
      <text x="14" y="20" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.2" letter-spacing="0.5">SUSPECT RANKING</text>
      <text x="238" y="20" text-anchor="end" fill="${ac.eyebrow}" font-family="${FONT_MONO}" font-size="9.2" font-weight="600">HIGH CONF</text>
      <line x1="14" y1="29" x2="238" y2="29" stroke="${t.gridLine}" stroke-width="0.9"/>

      <text x="14" y="47" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="9.8">#1  2422347  refactor</text>
      <text x="238" y="47" text-anchor="end" fill="${ac.b}" font-family="${FONT_MONO}" font-size="9.8" font-weight="700">96.0</text>
      <rect x="14" y="53" width="224" height="6" rx="3" fill="${t.barTrack}"/>
      <rect x="14" y="53" width="210" height="6" rx="3" fill="url(#${uid}-bar)"/>

      <text x="14" y="77" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="9.8">#2  0de833e  add calc</text>
      <text x="238" y="77" text-anchor="end" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.8">50.2</text>
      <rect x="14" y="83" width="224" height="6" rx="3" fill="${t.barTrack}"/>
      <rect x="14" y="83" width="112" height="6" rx="3" fill="${ac.a}" fill-opacity="0.58"/>

      <text x="14" y="107" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.8">#3  78d310d  notes</text>
      <text x="238" y="107" text-anchor="end" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.8">20.0</text>
      <rect x="14" y="113" width="224" height="6" rx="3" fill="${t.barTrack}"/>
      <rect x="14" y="113" width="46" height="6" rx="3" fill="${t.barMuted}"/>`;
}

// Micro-visual 7: 60s Chinese History Animator (Crimson-Gold 60s Storyboard Timeline)
function microHistoryAnimator(t, ac, uid) {
  return `
      <defs>
        <linearGradient id="${uid}-tl" x1="14" y1="0" x2="238" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${ac.a}"/>
          <stop offset="100%" stop-color="${ac.b}"/>
        </linearGradient>
      </defs>
      <text x="14" y="20" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="9.2" letter-spacing="0.5">EXPLAINER TIMELINE</text>
      <text x="238" y="20" text-anchor="end" fill="${ac.b}" font-family="${FONT_MONO}" font-size="9.2" font-weight="600">00:60</text>
      <line x1="14" y1="29" x2="238" y2="29" stroke="${t.gridLine}" stroke-width="0.9"/>

      <rect x="14" y="40" width="66" height="36" rx="6" fill="${t.pillBg}" stroke="${ac.a}" stroke-opacity="0.6" stroke-width="1"/>
      <text x="47" y="56" text-anchor="middle" fill="${ac.eyebrow}" font-family="${FONT_MONO}" font-size="8.4" font-weight="600">00–15s</text>
      <text x="47" y="69" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="8.8">HOOK</text>

      <rect x="93" y="40" width="66" height="36" rx="6" fill="${ac.statusBg}" stroke="${ac.b}" stroke-opacity="0.7" stroke-width="1"/>
      <text x="126" y="56" text-anchor="middle" fill="${ac.b}" font-family="${FONT_MONO}" font-size="8.4" font-weight="600">15–45s</text>
      <text x="126" y="69" text-anchor="middle" fill="${t.textPrimary}" font-family="${FONT_MONO}" font-size="8.8">STORY</text>

      <rect x="172" y="40" width="66" height="36" rx="6" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <text x="205" y="56" text-anchor="middle" fill="${t.textDim}" font-family="${FONT_MONO}" font-size="8.4">45–60s</text>
      <text x="205" y="69" text-anchor="middle" fill="${t.textSecondary}" font-family="${FONT_MONO}" font-size="8.8">IMPACT</text>

      <rect x="14" y="88" width="224" height="5" rx="2.5" fill="${t.barTrack}"/>
      <rect x="14" y="88" width="144" height="5" rx="2.5" fill="url(#${uid}-tl)"/>
      <circle cx="158" cy="90.5" r="4.1" fill="${ac.b}" stroke="${t.panelBg}" stroke-width="1.5"/>

      <line x1="14" y1="104" x2="238" y2="104" stroke="${t.gridLine}" stroke-width="0.9"/>
      <text x="14" y="120" fill="${t.textMuted}" font-family="${FONT_MONO}" font-size="9.2">Script · Storyboard · Motion</text>`;
}

// ---------------------------------------------------------------------------
// SLEEK COLORFUL AURORA WAVE FOOTER (900 x 86)
// ---------------------------------------------------------------------------
function buildFooter(mode) {
  const dark = mode === 'dark';
  const uid = `footer-${mode}`;
  const bg = dark ? '#0D1322' : '#FFFFFF';
  const border = dark ? '#1E293B' : '#E2E8F0';
  const textMain = dark ? '#F8FAFC' : '#0F172A';
  const textSub = dark ? '#94A3B8' : '#475569';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="86" viewBox="0 0 900 86" fill="none" role="img" aria-label="Always open to collaborating on AI tools, quantitative research, and creative software.">
  <defs>
    <linearGradient id="${uid}-w1" x1="0" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#6366F1"/>
      <stop offset="35%" stop-color="#A855F7"/>
      <stop offset="70%" stop-color="#F43F5E"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="${uid}-w2" x1="0" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="50%" stop-color="#818CF8"/>
      <stop offset="100%" stop-color="#FB7185"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <rect x="0.5" y="0.5" width="899" height="85" rx="14"/>
    </clipPath>
  </defs>

  <g clip-path="url(#${uid}-clip)">
    <rect width="900" height="86" fill="${bg}"/>
    <path d="M 0 58 C 180 34, 340 76, 540 52 C 700 34, 800 62, 900 48 L 900 86 L 0 86 Z" fill="url(#${uid}-w2)" fill-opacity="${dark ? '0.16' : '0.12'}"/>
    <path d="M 0 68 C 220 46, 420 82, 660 60 C 780 48, 845 64, 900 58 L 900 86 L 0 86 Z" fill="url(#${uid}-w1)" fill-opacity="${dark ? '0.28' : '0.18'}"/>
    <rect x="0" y="82.5" width="900" height="3.5" fill="url(#${uid}-w1)"/>

    <text x="450" y="34" text-anchor="middle" fill="${textMain}" font-family="${FONT_SANS}" font-size="14" font-weight="600" letter-spacing="-0.1">Thanks for stopping by — let's build something practical.</text>
    <text x="450" y="54" text-anchor="middle" fill="${textSub}" font-family="${FONT_MONO}" font-size="11">github.com/Jimmygodlight  ·  Sydney, Australia</text>
  </g>
  <rect x="0.5" y="0.5" width="899" height="85" rx="14" stroke="${border}" stroke-width="1"/>
</svg>`;
}

const PROJECTS = [
  {
    id: 'stockpulse-ai',
    accentKey: 'emeraldCyan',
    eyebrow: '01 · QUANTITATIVE FINANCE · LIVE WEB TERMINAL',
    title: 'StockPulse AI (V8)',
    status: 'LIVE APP · MIT ↗',
    statusWidth: 118,
    line1: 'Screen 5,000+ US stocks, view sector heatmaps, daily forecasts & intraday quotes.',
    line2: 'Point-in-time SEC EDGAR factor engine + $10k local virtual practice trading.',
    chips: ['Python', 'JavaScript', 'scikit-learn', 'SEC EDGAR', 'BigQuery ML'],
    microVisual: microStockPulse
  },
  {
    id: 'overlap-spec-agent',
    accentKey: 'violetRose',
    eyebrow: '02 · SPEC-DRIVEN AI WORKFLOW · INTERNSHIP PLANNER',
    title: 'Overlap · Spec-Driven PR Agent',
    status: 'LIVE APP · AGENT ↗',
    statusWidth: 132,
    line1: 'AU/US IT internship discovery & skill-gap project planner with weekly Codex sync.',
    line2: 'Built via a 6-helper spec-driven PR workflow with strict role-to-file guardrails.',
    chips: ['React 19', 'TypeScript', 'Vite 8', 'Vitest', 'Biome', 'Codex'],
    microVisual: microOverlapAgent
  },
  {
    id: 'keepmore',
    accentKey: 'tealMint',
    eyebrow: '03 · PERSONAL FINANCE · LOCAL-FIRST WEB APP',
    title: 'KeepMore',
    status: 'LIVE DEMO · MIT ↗',
    statusWidth: 124,
    line1: 'Local-first Australian budget, runway & FY 2026–27 tax modelling dashboard.',
    line2: 'Offline React 18 bundle, live sliders, CI unit tests & weekly RSS news refresh.',
    chips: ['React 18', 'JavaScript', 'HTML / CSS', 'GitHub Pages', 'CI Tests'],
    microVisual: microKeepMore
  },
  {
    id: 'fileflow',
    accentKey: 'skyIndigo',
    eyebrow: '04 · DOCUMENT AUTOMATION · LOCAL-FIRST RPA',
    title: 'FileFlow',
    status: 'LIVE APP · 100% ↗',
    statusWidth: 124,
    line1: 'Local-first batch document organiser, Watch Folder & Go Windows x64 launcher.',
    line2: 'Inspects PDF/DOCX/XLSX/PPTX + offline Tesseract OCR, SHA-256 dedup & ZIPs.',
    chips: ['Python', 'Go', 'JavaScript', 'Tesseract OCR', 'Playwright'],
    microVisual: microFileFlow
  },
  {
    id: 'cramcue',
    accentKey: 'coralAmber',
    eyebrow: '05 · EDTECH · ADAPTIVE STEM EXAM COACH',
    title: 'CramCue',
    status: 'INVITE BETA · GATE 4B',
    statusWidth: 146,
    line1: 'Next.js 16 exam-night synthesis & targeted error repair with 5-tier CAS grading.',
    line2: 'Stateless RAM PDF-to-Topic-Map, SymPy 3-Gate & fail-closed Upstash Redis guard.',
    chips: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind 4', 'Upstash Redis'],
    microVisual: microCramCue
  },
  {
    id: 'git-detective',
    accentKey: 'indigoViolet',
    eyebrow: '06 · AI DEVELOPER TOOL · AGENT SKILL',
    title: 'Git Detective (RCA Engine)',
    status: 'AGENT SKILL · PRIVATE',
    statusWidth: 146,
    line1: 'Deterministic, zero-dependency Python root-cause analysis engine for AI agents.',
    line2: 'Ranks suspect commits from stack traces, git blame & diffs (Claude / Codex).',
    chips: ['Python 3.9+', 'Git Blame', 'Claude / Codex Skill', 'GitHub Actions'],
    microVisual: microGitDetective
  },
  {
    id: 'chinese-history-animator',
    accentKey: 'crimsonGold',
    eyebrow: '07 · CREATIVE AI · VISUAL STORYTELLING',
    title: '60s Chinese History Animator',
    status: 'IN PROGRESS',
    statusWidth: 98,
    line1: 'Automated creator turning Chinese history topics into 60-second animated explainers.',
    line2: 'Combines structured narrative scripting, visual storyboarding & motion generation.',
    chips: ['AI Scripting', 'Storyboarding', 'Automated Animation', '60s Explainers'],
    microVisual: microHistoryAnimator
  }
];

for (const mode of ['dark', 'light']) {
  for (const proj of PROJECTS) {
    writeSvg(`assets/projects/${proj.id}-${mode}.svg`, buildProjectCard({ ...proj, mode }));
  }
  writeSvg(`assets/banners/footer-${mode}.svg`, buildFooter(mode));
}
